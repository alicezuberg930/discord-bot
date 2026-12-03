import {
  Injectable,
  Logger,
  type OnModuleDestroy,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';
import type { EnvironmentVariables } from '../config/environment.js';
import { INSTRUCTION_PROMPT } from '../config/utils/const.js';

const CONTEXT_CACHE_TTL_SECONDS = 720 * 60 * 60;
const CONTEXT_CACHE_REFRESH_MARGIN_MS = 5 * 60 * 1_000;
const CONTEXT_CACHE_RETRY_DELAY_MS = 5 * 60 * 1_000;
const CONTEXT_CACHE_DISPLAY_NAME = 'discord-bot-wiki-v1';

export interface GeminiAnswer {
  answer: string;
  model: string;
  usage: {
    inputTokens: number | null;
    cachedInputTokens: number | null;
    outputTokens: number | null;
    totalTokens: number | null;
  };
}

@Injectable()
export class GeminiService implements OnModuleDestroy {
  private readonly logger = new Logger(GeminiService.name);
  private readonly client: GoogleGenAI | null;
  private readonly model: string;
  private contextCache: { name: string; expiresAt: number } | null = null;
  private contextCachePromise: Promise<string | null> | null = null;
  private nextContextCacheAttemptAt = 0;

  constructor(
    private readonly configService: ConfigService<EnvironmentVariables, true>,
  ) {
    const apiKey = this.configService.get('GEMINI_API_KEY', { infer: true });
    this.model = this.configService.get('GEMINI_MODEL', { infer: true });
    this.client = apiKey ? new GoogleGenAI({ apiKey }) : null;
  }

  async ask(question: string): Promise<GeminiAnswer> {
    const client = this.client;

    if (!client) {
      throw new ServiceUnavailableException(
        'Gemini is not configured. Add GEMINI_API_KEY to .env and restart the app.',
      );
    }

    try {
      const cachedContent = await this.getContextCacheName(client);
      let response;

      try {
        response = await this.generateContent(client, question, cachedContent);
      } catch (error) {
        if (!cachedContent || !isCacheReferenceError(error)) {
          throw error;
        }

        this.contextCache = null;
        this.nextContextCacheAttemptAt = 0;
        this.logger.warn(
          'Gemini rejected the context cache; retrying this request without it.',
        );
        response = await this.generateContent(client, question, null);
      }

      const answer = response.text?.trim();

      if (!answer) {
        throw new Error('Gemini returned an empty response');
      }

      return {
        answer,
        model: response.modelVersion ?? this.model,
        usage: {
          inputTokens: response.usageMetadata?.promptTokenCount ?? null,
          cachedInputTokens:
            response.usageMetadata?.cachedContentTokenCount ?? null,
          outputTokens: response.usageMetadata?.candidatesTokenCount ?? null,
          totalTokens: response.usageMetadata?.totalTokenCount ?? null,
        },
      };
    } catch (error) {
      const stack = error instanceof Error ? error.stack : String(error);
      this.logger.error('Gemini request failed', stack);

      throw new ServiceUnavailableException(
        'Gemini could not answer right now. Please try again shortly.',
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    const cacheName = this.contextCache?.name;
    this.contextCache = null;

    if (!this.client || !cacheName) {
      return;
    }

    try {
      await this.client.caches.delete({ name: cacheName });
    } catch (error) {
      this.logger.warn(
        `Could not delete the Gemini context cache: ${errorMessage(error)}`,
      );
    }
  }

  private generateContent(
    client: GoogleGenAI,
    question: string,
    cachedContent: string | null,
  ) {
    return client.models.generateContent({
      model: this.model,
      contents: question,
      config: {
        maxOutputTokens: 1_200,
        ...(cachedContent
          ? { cachedContent }
          : { systemInstruction: INSTRUCTION_PROMPT }),
      },
    });
  }

  private async getContextCacheName(
    client: GoogleGenAI,
  ): Promise<string | null> {
    const now = Date.now();

    if (
      this.contextCache &&
      this.contextCache.expiresAt - now > CONTEXT_CACHE_REFRESH_MARGIN_MS
    ) {
      return this.contextCache.name;
    }

    if (now < this.nextContextCacheAttemptAt) {
      return null;
    }

    if (this.contextCachePromise) {
      return this.contextCachePromise;
    }

    this.contextCachePromise = this.createContextCache(client);

    try {
      return await this.contextCachePromise;
    } finally {
      this.contextCachePromise = null;
    }
  }

  private async createContextCache(
    client: GoogleGenAI,
  ): Promise<string | null> {
    try {
      const cache = await client.caches.create({
        model: this.model,
        config: {
          displayName: CONTEXT_CACHE_DISPLAY_NAME,
          systemInstruction: INSTRUCTION_PROMPT,
          ttl: `${CONTEXT_CACHE_TTL_SECONDS}s`,
        },
      });

      if (!cache.name) {
        throw new Error('Gemini returned a context cache without a name');
      }

      const reportedExpiration = cache.expireTime
        ? Date.parse(cache.expireTime)
        : Number.NaN;
      const expiresAt = Number.isFinite(reportedExpiration)
        ? reportedExpiration
        : Date.now() + CONTEXT_CACHE_TTL_SECONDS * 1_000;

      this.contextCache = { name: cache.name, expiresAt };
      this.nextContextCacheAttemptAt = 0;
      this.logger.log(
        `Gemini context cache ready (${cache.usageMetadata?.totalTokenCount ?? 'unknown'} tokens).`,
      );

      return cache.name;
    } catch (error) {
      this.contextCache = null;
      this.nextContextCacheAttemptAt = Date.now() + CONTEXT_CACHE_RETRY_DELAY_MS;
      this.logger.warn(
        `Gemini context caching is unavailable; using the full prompt for now: ${errorMessage(error)}`,
      );

      return null;
    }
  }
}

function isCacheReferenceError(error: unknown): boolean {
  if (!(error instanceof Error)) {
    return false;
  }

  const status =
    'status' in error && typeof error.status === 'number'
      ? error.status
      : undefined;

  return (
    (status === 400 || status === 404) &&
    /cache|cached[_ ]?content/i.test(error.message)
  );
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
