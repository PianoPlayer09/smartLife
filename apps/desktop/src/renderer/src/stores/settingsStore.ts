import { create } from "zustand";

export interface SettingsStoreState {
  readonly provider: string;
}

export const useSettingsStore = create<SettingsStoreState>(() => ({
  // TODO: Load persisted settings through the settings service.
  provider: "mock"
}));
