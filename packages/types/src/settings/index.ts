import type { AIProviderId } from "../ai";

export type ThemePreference = "system" | "light" | "dark";

export interface Settings {
  readonly provider: AIProviderId;
  readonly theme: ThemePreference;
  readonly workingHours: readonly [startHour: number, endHour: number];
  readonly sleepHours: readonly [startHour: number, endHour: number];
}
