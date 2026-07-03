import { create } from "zustand";

export interface ChatStoreState {
  readonly messages: readonly string[];
}

export const useChatStore = create<ChatStoreState>(() => ({
  // TODO: Replace string messages with the shared chat message model.
  messages: []
}));
