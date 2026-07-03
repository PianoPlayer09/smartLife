import type { AIProvider, AIResponse } from "@smartlife/types";

export const createMockProvider = (): AIProvider => ({
  async chat(): Promise<AIResponse> {
    // TODO: Return deterministic mock responses for tests.
    throw new Error("Mock provider chat is not implemented.");
  },
  stream(): AsyncIterable<AIResponse> {
    // TODO: Return deterministic mock stream chunks for tests.
    throw new Error("Mock provider streaming is not implemented.");
  },
  async toolCall(): Promise<AIResponse> {
    // TODO: Return deterministic mock tool-call responses for tests.
    throw new Error("Mock provider tool calls are not implemented.");
  },
  async embed(): Promise<readonly number[]> {
    // TODO: Return deterministic mock embeddings for tests.
    throw new Error("Mock provider embeddings are not implemented.");
  }
});
