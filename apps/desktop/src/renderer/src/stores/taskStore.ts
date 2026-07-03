import { create } from "zustand";

export interface TaskStoreState {
  readonly taskIds: readonly string[];
}

export const useTaskStore = create<TaskStoreState>(() => ({
  // TODO: Hydrate tasks through the task service.
  taskIds: []
}));
