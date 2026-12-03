import { Module } from '@nestjs/common';
import { PrismaModule } from '../database/prisma.module.js';
import { OllamaModule } from '../ollama/ollama.module.js';
import { ConversationService } from './conversation.service.js';

@Module({
  imports: [PrismaModule, OllamaModule],
  providers: [ConversationService],
  exports: [ConversationService],
})
export class ConversationModule {}
