import { Module } from '@nestjs/common';
import { OllamaModule } from '../ollama/ollama.module.js';
import { QuestionController } from './question.controller.js';

@Module({
  imports: [OllamaModule],
  controllers: [QuestionController],
})
export class QuestionModule {}
