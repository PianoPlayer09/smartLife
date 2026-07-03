export interface CalendarEvent {
  readonly id: string;
  readonly title: string;
  readonly start: Date;
  readonly end: Date;
  readonly fixed: boolean;
  readonly calendarId: string;
}

export type CreateEventInput = Omit<CalendarEvent, "id">;
