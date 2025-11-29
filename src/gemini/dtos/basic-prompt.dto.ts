import { IsNotEmpty, IsString } from "class-validator";

export class basicPromptDto {
    @IsString()
    @IsNotEmpty()
    prompt: string;
}