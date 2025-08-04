import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";
import dotenv from "dotenv";

dotenv.config();

export class LLMClient {
  private openai: OpenAI;
  private anthropic: Anthropic;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    this.anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }

  async generate(
    prompt: string,
    model: "gpt-4" | "claude-3" = "gpt-4"
  ): Promise<string> {
    try {
      if (model === "gpt-4") {
        const response = await this.openai.chat.completions.create({
          model: "gpt-4",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 1000,
          temperature: 0.7,
        });
        return response.choices[0].message.content || "";
      } else {
        const response = await this.anthropic.messages.create({
          model: "claude-3-sonnet-20240229",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        });
        return response.content[0].text;
      }
    } catch (error) {
      console.error("LLM generation error:", error);
      throw error;
    }
  }

  async generateStructured<T>(
    prompt: string,
    model: "gpt-4" | "claude-3" = "gpt-4"
  ): Promise<T> {
    const response = await this.generate(prompt, model);
    try {
      return JSON.parse(response) as T;
    } catch (error) {
      console.error("Failed to parse structured response:", error);
      throw new Error("Invalid JSON response from LLM");
    }
  }

  async generateWithSystemPrompt(
    systemPrompt: string,
    userPrompt: string,
    model: "gpt-4" | "claude-3" = "gpt-4"
  ): Promise<string> {
    try {
      if (model === "gpt-4") {
        const response = await this.openai.chat.completions.create({
          model: "gpt-4",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          max_tokens: 1000,
          temperature: 0.7,
        });
        return response.choices[0].message.content || "";
      } else {
        const response = await this.anthropic.messages.create({
          model: "claude-3-sonnet-20240229",
          max_tokens: 1000,
          messages: [
            { role: "user", content: `${systemPrompt}\n\n${userPrompt}` },
          ],
        });
        return response.content[0].text;
      }
    } catch (error) {
      console.error("LLM generation error:", error);
      throw error;
    }
  }
}
