import { Module } from '@nestjs/common';
import { ConversationModule } from '../conversation/conversation.module.js';
import { LiveUpdatesModule } from '../live/live-updates.module.js';
import { VerificationModule } from '../verification/verification.module.js';
import { DiscordController } from './discord.controller.js';
import { DiscordService } from './discord.service.js';

@Module({
  imports: [ConversationModule, VerificationModule, LiveUpdatesModule],
  controllers: [DiscordController],
  providers: [DiscordService],
  exports: [DiscordService],
})
export class DiscordModule {}
