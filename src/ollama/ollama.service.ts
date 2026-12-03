import {
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvironmentVariables } from '../config/environment.js';
import { INSTRUCTION_PROMPT } from '../config/utils/instruction.js';

export interface OllamaAnswer {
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
export class OllamaService {
  private readonly logger = new Logger(OllamaService.name);
  private readonly generateUrl: string;
  private readonly model: string;
  private readonly bearerToken?: string;

  constructor(
    private readonly configService: ConfigService<EnvironmentVariables, true>,
  ) {
    const baseUrl = this.configService.get('OLLAMA_BASE_URL', { infer: true });
    this.generateUrl = new URL('/api/generate', `${baseUrl}/`).toString();
    this.model = this.configService.get('OLLAMA_MODEL', { infer: true });
    this.bearerToken = this.configService.get('BEARER_TOKEN', { infer: true });
  }

  async ask(question: string): Promise<OllamaAnswer> {
    if (!this.bearerToken) {
      throw new ServiceUnavailableException(
        'Ollama is not configured. Add BEARER_TOKEN to .env and restart the app.',
      );
    }

    try {
      const response = await fetch(this.generateUrl, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${this.bearerToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.model,
          prompt: question,
          stream: false,
          system: INSTRUCTION_PROMPT
        }),
      });

      if (!response.ok) {
        throw new Error(await ollamaHttpError(response));
      }

      const payload: unknown = await response.json();

      if (!isRecord(payload) || typeof payload.response !== 'string') {
        throw new Error('Ollama returned an invalid response');
      }

      const answer = payload.response.trim();

      if (!answer) {
        throw new Error('Ollama returned an empty response');
      }

      const inputTokens = optionalNumber(payload.prompt_eval_count);
      const outputTokens = optionalNumber(payload.eval_count);

      return {
        answer,
        model: typeof payload.model === 'string' ? payload.model : this.model,
        usage: {
          inputTokens,
          cachedInputTokens: optionalNumber(payload.prompt_eval_cached_count),
          outputTokens,
          totalTokens:
            inputTokens === null || outputTokens === null
              ? null
              : inputTokens + outputTokens,
        },
      };
    } catch (error) {
      const stack = error instanceof Error ? error.stack : String(error);
      this.logger.error('Ollama request failed', stack);

      throw new ServiceUnavailableException(
        'Ollama could not answer right now. Please try again shortly.',
      );
    }
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function optionalNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

async function ollamaHttpError(response: Response): Promise<string> {
  const body = (await response.text())
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 300);
  const suffix = body ? `: ${body}` : '';
  return `Ollama returned HTTP ${response.status} ${response.statusText}${suffix}`;
}
