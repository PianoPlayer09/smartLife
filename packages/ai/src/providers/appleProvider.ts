import type { AIProvider, AIResponse } from "@smartlife/types";

export const createAppleProvider = (): AIProvider => ({
  async chat(): Promise<AIResponse> {
    // TODO: Integrate Apple's Foundation Models provider.
    throw new Error("Apple provider is not implemented.");
  },
  stream(): AsyncIterable<AIResponse> {
    // TODO: Stream responses from Apple's Foundation Models provider.
    throw new Error("Apple provider streaming is not implemented.");
  },
  async toolCall(): Promise<AIResponse> {
    // TODO: Route tool calls through the application tool system.
    throw new Error("Apple provider tool calls are not implemented.");
  },
  async embed(): Promise<readonly number[]> {
    // TODO: Add local embedding support when needed.
    throw new Error("Apple provider embeddings are not implemented.");
  }
});
