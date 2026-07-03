export type AIProviderId = "apple" | "mock" | "ollama" | "openai" | "anthropic" | "self-hosted";

export interface ChatMessage {
  readonly id: string;
  readonly role: "system" | "user" | "assistant" | "tool";
  readonly content: string;
  readonly createdAt: Date;
}

export interface ToolCall {
  readonly name: string;
  readonly arguments: Record<string, unknown>;
}

export interface AIResponse {
  readonly content: string;
  readonly toolCalls: readonly ToolCall[];
}

export interface AIProvider {
  chat(messages: readonly ChatMessage[]): Promise<AIResponse>;
  stream(messages: readonly ChatMessage[]): AsyncIterable<AIResponse>;
  toolCall(call: ToolCall): Promise<AIResponse>;
  embed(input: string): Promise<readonly number[]>;
}
