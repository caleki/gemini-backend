import { Body, Controller, Post } from '@nestjs/common';
import { GeminiService } from './gemini.service';
import { basicPromptDto } from './dtos/basic-prompt.dto';

@Controller('gemini')
export class GeminiController {
  constructor(private readonly geminiService: GeminiService) {}

@Post('basic-prompt')
async basicPrompt(@Body() basicPromptDto :basicPromptDto){
  return this.geminiService.basicPrompt(basicPromptDto);
}
}
