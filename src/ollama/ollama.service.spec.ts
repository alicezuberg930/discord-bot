import { Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvironmentVariables } from '../config/environment.js';
import { OllamaService } from './ollama.service.js';

function createService(
  overrides: Partial<EnvironmentVariables> = {},
): OllamaService {
  const values: Partial<EnvironmentVariables> = {
    OLLAMA_BASE_URL: 'http://192.168.1.48:11434',
    OLLAMA_MODEL: 'qwen3.8:27b-q8_0',
    BEARER_TOKEN: 'test-bearer-token',
    ...overrides,
  };
  const config = {
    get: (key: keyof EnvironmentVariables) => values[key],
  } as unknown as ConfigService<EnvironmentVariables, true>;

  return new OllamaService(config);
}

describe('OllamaService', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal('fetch', fetchMock);
    vi.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('sends an authenticated non-streaming generation request', async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          model: 'qwen3.8:27b-q8_0',
          response: '  Câu trả lời  ',
          done: true,
          prompt_eval_count: 25,
          prompt_eval_cached_count: 10,
          eval_count: 7,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );
    const service = createService();

    await expect(service.ask('Câu hỏi')).resolves.toEqual({
      answer: 'Câu trả lời',
      model: 'qwen3.8:27b-q8_0',
      usage: {
        inputTokens: 25,
        cachedInputTokens: 10,
        outputTokens: 7,
        totalTokens: 32,
      },
    });
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith(
      'http://192.168.1.48:11434/api/generate',
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: 'Bearer test-bearer-token',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'qwen3.8:27b-q8_0',
          prompt: 'Câu hỏi',
          stream: false,
        }),
      },
    );
  });

  it('requires the Caddy bearer token before sending a request', async () => {
    const service = createService({ BEARER_TOKEN: undefined });

    await expect(service.ask('Câu hỏi')).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns a service error when Ollama rejects the request', async () => {
    fetchMock.mockResolvedValue(
      new Response('Unauthorized', { status: 401, statusText: 'Unauthorized' }),
    );
    const service = createService();

    await expect(service.ask('Câu hỏi')).rejects.toThrow(
      'Ollama could not answer right now',
    );
  });
});
