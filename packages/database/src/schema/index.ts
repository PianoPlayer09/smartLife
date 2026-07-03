import type { CalendarEvent, Settings, Task } from "@smartlife/types";

export interface DatabaseSchema {
  readonly tasks: Task;
  readonly events: CalendarEvent;
  readonly settings: Settings;
}
