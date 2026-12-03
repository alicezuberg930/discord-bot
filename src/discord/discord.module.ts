import { Module } from '@nestjs/common';
import { LiveUpdatesModule } from '../live/live-updates.module.js';
import { OllamaModule } from '../ollama/ollama.module.js';
import { VerificationModule } from '../verification/verification.module.js';
import { DiscordController } from './discord.controller.js';
import { DiscordService } from './discord.service.js';

@Module({
  imports: [OllamaModule, VerificationModule, LiveUpdatesModule],
  controllers: [DiscordController],
  providers: [DiscordService],
  exports: [DiscordService],
})
export class DiscordModule {}
