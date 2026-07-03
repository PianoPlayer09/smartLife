import type { CalendarEvent } from "@smartlife/types";

export interface CalendarService {
  listEvents(): Promise<readonly CalendarEvent[]>;
}

export const createCalendarService = (): CalendarService => ({
  async listEvents(): Promise<readonly CalendarEvent[]> {
    // TODO: Connect to the application calendar service over IPC.
    return [];
  }
});
