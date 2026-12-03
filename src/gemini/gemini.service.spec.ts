import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvironmentVariables } from '../config/environment.js';
import { INSTRUCTION_PROMPT } from '../config/utils/const.js';
import { GeminiService } from './gemini.service.js';

const genAiMocks = vi.hoisted(() => ({
  createCache: vi.fn(),
  deleteCache: vi.fn(),
  generateContent: vi.fn(),
}));

vi.mock('@google/genai', () => ({
  GoogleGenAI: class {
    readonly caches = {
      create: genAiMocks.createCache,
      delete: genAiMocks.deleteCache,
    };

    readonly models = {
      generateContent: genAiMocks.generateContent,
    };
  },
}));

function createService(): GeminiService {
  const values: Partial<EnvironmentVariables> = {
    GEMINI_API_KEY: 'test-api-key',
    GEMINI_MODEL: 'gemini-flash-latest',
  };
  const config = {
    get: (key: keyof EnvironmentVariables) => values[key],
  } as unknown as ConfigService<EnvironmentVariables, true>;

  return new GeminiService(config);
}

function successfulResponse() {
  return {
    text: 'Câu trả lời',
    modelVersion: 'gemini-test',
    usageMetadata: {
      promptTokenCount: 10_010,
      cachedContentTokenCount: 10_000,
      candidatesTokenCount: 20,
      totalTokenCount: 10_030,
    },
  };
}

describe('GeminiService context caching', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(Logger.prototype, 'log').mockImplementation(() => undefined);
    vi.spyOn(Logger.prototype, 'warn').mockImplementation(() => undefined);
    genAiMocks.createCache.mockResolvedValue({
      name: 'cachedContents/wiki-1',
      expireTime: new Date(Date.now() + 60 * 60 * 1_000).toISOString(),
      usageMetadata: { totalTokenCount: 10_000 },
    });
    genAiMocks.generateContent.mockResolvedValue(successfulResponse());
    genAiMocks.deleteCache.mockResolvedValue({});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('creates one cache and reuses it for subsequent questions', async () => {
    const service = createService();

    const firstAnswer = await service.ask('Câu hỏi thứ nhất');
    await service.ask('Câu hỏi thứ hai');

    expect(genAiMocks.createCache).toHaveBeenCalledOnce();
    expect(genAiMocks.createCache).toHaveBeenCalledWith({
      model: 'gemini-flash-latest',
      config: {
        displayName: 'discord-bot-wiki-v1',
        systemInstruction: INSTRUCTION_PROMPT,
        ttl: '2592000s',
      },
    });
    expect(genAiMocks.generateContent).toHaveBeenCalledTimes(2);
    expect(genAiMocks.generateContent).toHaveBeenNthCalledWith(1, {
      model: 'gemini-flash-latest',
      contents: 'Câu hỏi thứ nhất',
      config: {
        maxOutputTokens: 1_200,
        cachedContent: 'cachedContents/wiki-1',
      },
    });
    expect(genAiMocks.generateContent).toHaveBeenNthCalledWith(2, {
      model: 'gemini-flash-latest',
      contents: 'Câu hỏi thứ hai',
      config: {
        maxOutputTokens: 1_200,
        cachedContent: 'cachedContents/wiki-1',
      },
    });
    expect(firstAnswer.usage.cachedInputTokens).toBe(10_000);

    await service.onModuleDestroy();
    expect(genAiMocks.deleteCache).toHaveBeenCalledWith({
      name: 'cachedContents/wiki-1',
    });
  });

  it('uses the full prompt when cache creation is unavailable', async () => {
    genAiMocks.createCache.mockRejectedValueOnce(
      new Error('Caching is not supported by this model'),
    );
    const service = createService();

    await service.ask('Câu hỏi');
    await service.ask('Câu hỏi khác');

    expect(genAiMocks.createCache).toHaveBeenCalledOnce();
    expect(genAiMocks.generateContent).toHaveBeenCalledTimes(2);
    expect(genAiMocks.generateContent).toHaveBeenLastCalledWith({
      model: 'gemini-flash-latest',
      contents: 'Câu hỏi khác',
      config: {
        maxOutputTokens: 1_200,
        systemInstruction: INSTRUCTION_PROMPT,
      },
    });
  });

  it('retries without the cache when Gemini reports an invalid cache', async () => {
    genAiMocks.generateContent
      .mockRejectedValueOnce(
        Object.assign(new Error('CachedContent was not found'), {
          status: 404,
        }),
      )
      .mockResolvedValueOnce(successfulResponse());
    const service = createService();

    await service.ask('Câu hỏi');

    expect(genAiMocks.generateContent).toHaveBeenCalledTimes(2);
    expect(genAiMocks.generateContent).toHaveBeenLastCalledWith({
      model: 'gemini-flash-latest',
      contents: 'Câu hỏi',
      config: {
        maxOutputTokens: 1_200,
        systemInstruction: INSTRUCTION_PROMPT,
      },
    });
  });
});
