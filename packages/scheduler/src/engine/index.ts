import type { CalendarEvent, Task } from "@smartlife/types";

export interface SchedulePlan {
  readonly tasks: readonly Task[];
  readonly events: readonly CalendarEvent[];
}

export interface SchedulerEngine {
  plan(tasks: readonly Task[], events: readonly CalendarEvent[]): Promise<SchedulePlan>;
}

export const createSchedulerEngine = (): SchedulerEngine => ({
  async plan(tasks: readonly Task[], events: readonly CalendarEvent[]): Promise<SchedulePlan> {
    // TODO: Implement scheduling optimization in a later stage.
    return { tasks, events };
  }
});
