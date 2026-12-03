import { Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvironmentVariables } from '../config/environment.js';
import { INSTRUCTION_PROMPT } from '../config/utils/instruction.js';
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
          system: INSTRUCTION_PROMPT,
        }),
      },
    );
  });

  it('sends conversation history to the non-streaming chat endpoint', async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          model: 'qwen3.8:27b-q8_0',
          message: { role: 'assistant', content: ' Trả lời có nhớ ' },
          done: true,
          prompt_eval_count: 40,
          eval_count: 8,
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );
    const service = createService();
    const messages = [
      { role: 'system' as const, content: 'System prompt' },
      { role: 'user' as const, content: 'Previous question' },
      { role: 'assistant' as const, content: 'Previous answer' },
      { role: 'user' as const, content: 'Current question' },
    ];

    await expect(service.chat(messages)).resolves.toMatchObject({
      answer: 'Trả lời có nhớ',
      usage: { inputTokens: 40, outputTokens: 8, totalTokens: 48 },
    });
    expect(fetchMock).toHaveBeenCalledWith(
      'http://192.168.1.48:11434/api/chat',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          model: 'qwen3.8:27b-q8_0',
          messages,
          stream: false,
        }),
      }),
    );
  });

  it('maps a summary output limit to Ollama num_predict', async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          message: { role: 'assistant', content: 'Short summary' },
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );
    const service = createService();
    const messages = [{ role: 'user' as const, content: 'Summarize this' }];

    await service.chat(messages, { numPredict: 1_600 });

    expect(fetchMock).toHaveBeenCalledWith(
      'http://192.168.1.48:11434/api/chat',
      expect.objectContaining({
        body: JSON.stringify({
          model: 'qwen3.8:27b-q8_0',
          messages,
          stream: false,
          options: { num_predict: 1_600 },
        }),
      }),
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
