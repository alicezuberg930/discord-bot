import { BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MessageFlags, type ChatInputCommandInteraction } from 'discord.js';
import type { EnvironmentVariables } from '../config/environment.js';
import { ConversationService } from '../conversation/conversation.service.js';
import { LiveUpdatesService } from '../live/live-updates.service.js';
import type { OllamaAnswer } from '../ollama/ollama.service.js';
import { UserVerificationService } from '../verification/user-verification.service.js';
import { DiscordService } from './discord.service.js';

type DiscordQuestionHandlers = {
  answerQuestion(interaction: ChatInputCommandInteraction): Promise<void>;
  resetConversation(interaction: ChatInputCommandInteraction): Promise<void>;
};

const answer: OllamaAnswer = {
  answer: 'Remembered answer',
  model: 'qwen3.8:27b-q8_0',
  usage: {
    inputTokens: 10,
    cachedInputTokens: null,
    outputTokens: 5,
    totalTokens: 15,
  },
};

function createHarness() {
  const conversation = {
    ask: vi.fn().mockResolvedValue(answer),
    reset: vi.fn().mockResolvedValue(true),
  };
  const config = {
    get: vi.fn().mockReturnValue(false),
  } as unknown as ConfigService<EnvironmentVariables, true>;
  const service = new DiscordService(
    config,
    conversation as unknown as ConversationService,
    {} as UserVerificationService,
    {} as LiveUpdatesService,
  );

  return {
    handlers: service as unknown as DiscordQuestionHandlers,
    conversation,
  };
}

function questionInteraction(overrides: { guildId?: string | null } = {}): {
  interaction: ChatInputCommandInteraction;
  deferReply: ReturnType<typeof vi.fn>;
  editReply: ReturnType<typeof vi.fn>;
} {
  const deferReply = vi.fn().mockResolvedValue(undefined);
  const editReply = vi.fn().mockResolvedValue(undefined);
  const interaction = {
    guildId: 'guild-from-discord',
    user: { id: 'user-from-discord' },
    options: {
      getString: vi.fn().mockReturnValue('What did I ask?'),
    },
    deferReply,
    editReply,
    followUp: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  } as unknown as ChatInputCommandInteraction;

  return { interaction, deferReply, editReply };
}

describe('DiscordService conversation commands', () => {
  it('derives the conversation scope from the Discord interaction', async () => {
    const { handlers, conversation } = createHarness();
    const { interaction, deferReply, editReply } = questionInteraction();

    await handlers.answerQuestion(interaction);

    expect(conversation.ask).toHaveBeenCalledWith({
      guildId: 'guild-from-discord',
      discordUserId: 'user-from-discord',
      question: 'What did I ask?',
    });
    expect(deferReply).toHaveBeenCalledOnce();
    expect(editReply).toHaveBeenCalledWith('Remembered answer');
  });

  it('rejects direct messages instead of creating a shared memory scope', async () => {
    const { handlers, conversation } = createHarness();
    const { interaction, deferReply } = questionInteraction({ guildId: null });

    await expect(handlers.answerQuestion(interaction)).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(conversation.ask).not.toHaveBeenCalled();
    expect(deferReply).not.toHaveBeenCalled();
  });

  it('defers an ephemeral reset before erasing only that user and guild', async () => {
    const { handlers, conversation } = createHarness();
    const { interaction, deferReply, editReply } = questionInteraction();

    await handlers.resetConversation(interaction);

    expect(deferReply).toHaveBeenCalledWith({
      flags: MessageFlags.Ephemeral,
    });
    expect(conversation.reset).toHaveBeenCalledWith({
      guildId: 'guild-from-discord',
      discordUserId: 'user-from-discord',
    });
    expect(deferReply.mock.invocationCallOrder[0]).toBeLessThan(
      conversation.reset.mock.invocationCallOrder[0],
    );
    expect(editReply).toHaveBeenCalledWith(
      'Lịch sử trò chuyện AI của bạn đã được xóa.',
    );
  });
});
