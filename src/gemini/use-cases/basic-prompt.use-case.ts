import { GoogleGenAI } from "@google/genai";
import { basicPromptDto } from "../dtos/basic-prompt.dto";

interface Options {
    model?: string;
    systemInstruction?: string;

}

export const basicPromptUseCase = async  (
    ai: GoogleGenAI,
     basicPromptDto: basicPromptDto,
     Options?: Options,
) => {
    const {
       model = "gemini-2.5-flash",
       systemInstruction = 'Responde unicamente en español, en formato markdown. Usa emojis',
    } = Options ?? {};
     const response = await ai.models.generateContent({
    model: model,
    contents: basicPromptDto.prompt,
    config: {
        systemInstruction: systemInstruction,
    },
  });
        return response.text;
    }
