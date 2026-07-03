import type { Task } from "@smartlife/types";

export interface TaskService {
  listTasks(): Promise<readonly Task[]>;
}

export const createTaskService = (): TaskService => ({
  async listTasks(): Promise<readonly Task[]> {
    // TODO: Connect to the application task service over IPC.
    return [];
  }
});
