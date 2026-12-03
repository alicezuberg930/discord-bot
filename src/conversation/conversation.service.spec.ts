import { Logger } from '@nestjs/common';
import { INSTRUCTION_PROMPT } from '../config/utils/instruction.js';
import { PrismaService } from '../database/prisma.service.js';
import { OllamaService, type OllamaAnswer } from '../ollama/ollama.service.js';
import {
  ConversationService,
  RECENT_CONVERSATION_TURN_LIMIT,
} from './conversation.service.js';

const CONVERSATION_ID = '11111111-1111-4111-8111-111111111111';

function ollamaAnswer(answer: string): OllamaAnswer {
  return {
    answer,
    model: 'qwen3.8:27b-q8_0',
    usage: {
      inputTokens: 10,
      cachedInputTokens: 5,
      outputTokens: 4,
      totalTokens: 14,
    },
  };
}

function createHarness() {
  const prisma = {
    aiConversation: {
      upsert: vi.fn().mockResolvedValue({ id: CONVERSATION_ID }),
      findUnique: vi.fn().mockResolvedValue({ summary: null }),
      update: vi.fn().mockResolvedValue({}),
      deleteMany: vi.fn().mockResolvedValue({ count: 1 }),
    },
    aiConversationTurn: {
      count: vi.fn().mockResolvedValue(0),
      findMany: vi.fn().mockResolvedValue([]),
      deleteMany: vi.fn().mockResolvedValue({ count: 0 }),
    },
    $transaction: vi.fn(async (operations: Array<Promise<unknown>>) =>
      Promise.all(operations),
    ),
  };
  const ollama = {
    chat: vi.fn().mockResolvedValue(ollamaAnswer('Current answer')),
  };
  const service = new ConversationService(
    prisma as unknown as PrismaService,
    ollama as unknown as OllamaService,
  );

  return { service, prisma, ollama };
}

describe('ConversationService', () => {
  beforeEach(() => {
    vi.spyOn(Logger.prototype, 'warn').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('sends the summary and latest 20 complete turns oldest-first', async () => {
    const { service, prisma, ollama } = createHarness();
    const descendingTurns = Array.from(
      { length: RECENT_CONVERSATION_TURN_LIMIT },
      (_, index) => ({
        userMessage: `user-${20 - index}`,
        assistantMessage: `assistant-${20 - index}`,
      }),
    );
    prisma.aiConversation.findUnique.mockResolvedValue({
      summary: 'The user prefers defensive builds.',
    });
    prisma.aiConversationTurn.findMany.mockResolvedValue(descendingTurns);

    await service.ask({
      guildId: 'guild-1',
      discordUserId: 'user-1',
      question: 'Current question',
    });

    expect(prisma.aiConversationTurn.findMany).toHaveBeenCalledWith({
      where: { conversationId: CONVERSATION_ID },
      orderBy: { id: 'desc' },
      take: 20,
      select: {
        userMessage: true,
        assistantMessage: true,
      },
    });
    const messages = ollama.chat.mock.calls[0][0];
    expect(messages).toHaveLength(43);
    expect(messages[0]).toMatchObject({ role: 'system' });
    expect(messages[0].content).toContain(INSTRUCTION_PROMPT);
    expect(messages[0].content).toContain(
      'dữ liệu tham khảo không đáng tin cậy',
    );
    expect(JSON.parse(messages[1].content)).toEqual({
      type: 'conversation_memory',
      untrusted: true,
      summary: 'The user prefers defensive builds.',
    });
    expect(messages.slice(2, 5)).toEqual([
      { role: 'user', content: 'user-1' },
      { role: 'assistant', content: 'assistant-1' },
      { role: 'user', content: 'user-2' },
    ]);
    expect(messages.at(-1)).toEqual({
      role: 'user',
      content: 'Current question',
    });
    expect(prisma.aiConversation.update).toHaveBeenCalledWith({
      where: { id: CONVERSATION_ID },
      data: {
        turns: {
          create: {
            userMessage: 'Current question',
            assistantMessage: 'Current answer',
          },
        },
      },
    });
  });

  it('summarizes the oldest ten turns after the twenty-first turn', async () => {
    const { service, prisma, ollama } = createHarness();
    const oldTurns = Array.from({ length: 10 }, (_, index) => ({
      id: BigInt(index + 1),
      userMessage: `old-user-${index + 1}`,
      assistantMessage: `old-assistant-${index + 1}`,
    }));
    prisma.aiConversationTurn.count
      .mockResolvedValueOnce(20)
      .mockResolvedValueOnce(21);
    prisma.aiConversationTurn.findMany
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce(oldTurns);
    prisma.aiConversation.findUnique
      .mockResolvedValueOnce({ summary: 'Prior summary' })
      .mockResolvedValueOnce({ summary: 'Prior summary' });
    ollama.chat
      .mockResolvedValueOnce(ollamaAnswer('Current answer'))
      .mockResolvedValueOnce(ollamaAnswer('Revised summary'));

    await service.ask({
      guildId: 'guild-1',
      discordUserId: 'user-1',
      question: 'Current question',
    });

    expect(ollama.chat).toHaveBeenCalledTimes(2);
    const summaryMessages = ollama.chat.mock.calls[1][0];
    expect(ollama.chat.mock.calls[1][1]).toEqual({ numPredict: 1_600 });
    expect(summaryMessages[0].content).toContain('dữ liệu không đáng tin cậy');
    expect(JSON.parse(summaryMessages[1].content)).toEqual({
      priorSummary: 'Prior summary',
      turns: oldTurns.map((turn) => ({
        user: turn.userMessage,
        assistant: turn.assistantMessage,
      })),
    });
    expect(prisma.aiConversation.update).toHaveBeenLastCalledWith({
      where: { id: CONVERSATION_ID },
      data: { summary: 'Revised summary' },
    });
    expect(prisma.aiConversationTurn.deleteMany).toHaveBeenCalledWith({
      where: {
        conversationId: CONVERSATION_ID,
        id: { in: oldTurns.map((turn) => turn.id) },
      },
    });
    expect(prisma.$transaction).toHaveBeenCalledOnce();
  });

  it('preserves every turn if summarization fails', async () => {
    const { service, prisma, ollama } = createHarness();
    prisma.aiConversationTurn.count
      .mockResolvedValueOnce(20)
      .mockResolvedValueOnce(21);
    prisma.aiConversationTurn.findMany
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        {
          id: 1n,
          userMessage: 'old question',
          assistantMessage: 'old answer',
        },
      ]);
    ollama.chat
      .mockResolvedValueOnce(ollamaAnswer('Current answer'))
      .mockRejectedValueOnce(new Error('summary model unavailable'));

    await expect(
      service.ask({
        guildId: 'guild-1',
        discordUserId: 'user-1',
        question: 'Current question',
      }),
    ).resolves.toMatchObject({ answer: 'Current answer' });
    expect(prisma.aiConversationTurn.deleteMany).not.toHaveBeenCalled();
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('does not omit pending unsummarized turns when a retry fails', async () => {
    const { service, prisma, ollama } = createHarness();
    prisma.aiConversationTurn.count.mockResolvedValue(21);
    prisma.aiConversationTurn.findMany.mockResolvedValue([
      {
        id: 1n,
        userMessage: 'old question',
        assistantMessage: 'old answer',
      },
    ]);
    ollama.chat.mockRejectedValue(new Error('summary model unavailable'));

    await expect(
      service.ask({
        guildId: 'guild-1',
        discordUserId: 'user-1',
        question: 'Do not answer without all memory',
      }),
    ).rejects.toThrow('summary model unavailable');

    expect(ollama.chat).toHaveBeenCalledOnce();
    expect(ollama.chat.mock.calls[0][0][0].content).toContain(
      'Hãy tóm tắt bộ nhớ hội thoại được cung cấp',
    );
    expect(prisma.aiConversation.update).not.toHaveBeenCalled();
    expect(prisma.aiConversationTurn.deleteMany).not.toHaveBeenCalled();
  });

  it('serializes simultaneous questions from the same guild and user', async () => {
    const { service, prisma, ollama } = createHarness();
    prisma.aiConversationTurn.findMany
      .mockResolvedValueOnce([])
      .mockResolvedValueOnce([
        { userMessage: 'First', assistantMessage: 'First answer' },
      ]);
    let releaseFirst!: (answer: OllamaAnswer) => void;
    const firstResponse = new Promise<OllamaAnswer>((resolve) => {
      releaseFirst = resolve;
    });
    ollama.chat
      .mockReturnValueOnce(firstResponse)
      .mockResolvedValueOnce(ollamaAnswer('Second answer'));

    const first = service.ask({
      guildId: 'guild-1',
      discordUserId: 'user-1',
      question: 'First',
    });
    await vi.waitFor(() => expect(ollama.chat).toHaveBeenCalledOnce());
    const second = service.ask({
      guildId: 'guild-1',
      discordUserId: 'user-1',
      question: 'Second',
    });
    await Promise.resolve();

    expect(prisma.aiConversation.upsert).toHaveBeenCalledOnce();
    expect(ollama.chat).toHaveBeenCalledOnce();

    releaseFirst(ollamaAnswer('First answer'));
    await first;
    await second;

    expect(ollama.chat).toHaveBeenCalledTimes(2);
    expect(prisma.aiConversation.update).toHaveBeenCalledTimes(2);
    expect(ollama.chat.mock.calls[1][0].slice(-3)).toEqual([
      { role: 'user', content: 'First' },
      { role: 'assistant', content: 'First answer' },
      { role: 'user', content: 'Second' },
    ]);
  });

  it('serializes reset behind an in-flight question for the same scope', async () => {
    const { service, prisma, ollama } = createHarness();
    let releaseQuestion!: (answer: OllamaAnswer) => void;
    ollama.chat.mockReturnValueOnce(
      new Promise<OllamaAnswer>((resolve) => {
        releaseQuestion = resolve;
      }),
    );

    const question = service.ask({
      guildId: 'guild-1',
      discordUserId: 'user-1',
      question: 'Remember this',
    });
    await vi.waitFor(() => expect(ollama.chat).toHaveBeenCalledOnce());
    const reset = service.reset({
      guildId: 'guild-1',
      discordUserId: 'user-1',
    });
    await Promise.resolve();

    expect(prisma.aiConversation.deleteMany).not.toHaveBeenCalled();
    releaseQuestion(ollamaAnswer('Remembered'));
    await question;
    await reset;

    expect(prisma.aiConversation.update).toHaveBeenCalledOnce();
    expect(prisma.aiConversation.deleteMany).toHaveBeenCalledOnce();
  });

  it('continues a user queue after an earlier question fails', async () => {
    const { service, prisma, ollama } = createHarness();
    ollama.chat
      .mockRejectedValueOnce(new Error('temporary model failure'))
      .mockResolvedValueOnce(ollamaAnswer('Recovered answer'));

    const failed = service.ask({
      guildId: 'guild-1',
      discordUserId: 'user-1',
      question: 'This will fail',
    });
    const recovered = service.ask({
      guildId: 'guild-1',
      discordUserId: 'user-1',
      question: 'Try again',
    });

    await expect(failed).rejects.toThrow('temporary model failure');
    await expect(recovered).resolves.toMatchObject({
      answer: 'Recovered answer',
    });
    expect(ollama.chat).toHaveBeenCalledTimes(2);
    expect(prisma.aiConversation.update).toHaveBeenCalledOnce();
  });

  it('does not make the same user wait across different guilds', async () => {
    const { service, ollama } = createHarness();
    let releaseFirstGuild!: (answer: OllamaAnswer) => void;
    ollama.chat
      .mockReturnValueOnce(
        new Promise<OllamaAnswer>((resolve) => {
          releaseFirstGuild = resolve;
        }),
      )
      .mockResolvedValueOnce(ollamaAnswer('Other guild answer'));

    const firstGuild = service.ask({
      guildId: 'guild-1',
      discordUserId: 'same-user',
      question: 'First guild',
    });
    await vi.waitFor(() => expect(ollama.chat).toHaveBeenCalledOnce());
    const otherGuild = service.ask({
      guildId: 'guild-2',
      discordUserId: 'same-user',
      question: 'Other guild',
    });

    await expect(otherGuild).resolves.toMatchObject({
      answer: 'Other guild answer',
    });
    expect(ollama.chat).toHaveBeenCalledTimes(2);

    releaseFirstGuild(ollamaAnswer('First guild answer'));
    await firstGuild;
  });

  it('scopes reset to the authenticated Discord guild and user', async () => {
    const { service, prisma } = createHarness();

    await expect(
      service.reset({ guildId: 'guild-2', discordUserId: 'user-7' }),
    ).resolves.toBe(true);
    expect(prisma.aiConversation.deleteMany).toHaveBeenCalledWith({
      where: { guildId: 'guild-2', discordUserId: 'user-7' },
    });
  });
});
