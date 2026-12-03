import { BadRequestException } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import { OllamaService, type OllamaAnswer } from '../ollama/ollama.service.js';
import { QuestionController } from './question.controller.js';

describe('QuestionController', () => {
  let controller: QuestionController;
  let ask: ReturnType<typeof vi.fn>;

  const answer: OllamaAnswer = {
    answer: '**Paris**',
    model: 'qwen3.8:27b-q8_0',
    usage: {
      inputTokens: 7,
      cachedInputTokens: 5,
      outputTokens: 2,
      totalTokens: 9,
    },
  };

  beforeEach(async () => {
    ask = vi.fn().mockResolvedValue(answer);

    const module: TestingModule = await Test.createTestingModule({
      controllers: [QuestionController],
      providers: [
        {
          provide: OllamaService,
          useValue: { ask },
        },
      ],
    }).compile();

    controller = module.get(QuestionController);
  });

  it('sends a trimmed question to Ollama', async () => {
    await expect(
      controller.question({ question: '  What is the capital of France?  ' }),
    ).resolves.toEqual(answer);
    expect(ask).toHaveBeenCalledWith('What is the capital of France?');
  });

  it('ignores caller-provided Discord conversation identifiers', async () => {
    await controller.question({
      question: 'Hello',
      guildId: 'forged-guild',
      discordUserId: 'victim-user',
    });

    expect(ask).toHaveBeenCalledWith('Hello');
  });

  it('rejects an empty question', async () => {
    await expect(controller.question({ question: ' ' })).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(ask).not.toHaveBeenCalled();
  });
});
