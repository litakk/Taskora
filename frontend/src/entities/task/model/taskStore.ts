import { create } from "zustand"
import { getTasks } from "../api/getTask";
import { updateTask } from "../api/updateTask";
import { createTask } from "../api/createTask";
import { deleteTaskApi } from "../api/deleteTask";

export interface Task {
  id: string;
  title: string;
  status: "Todo" | "In Progress" | "Done";
  description: string
}

interface TaskStoreState {
  tasks: Task[];

  searchQuery: string;
  setSearchQuery: (q: string) => void;

  selectedTaskId: string | null;
  openTaskDetail: (id: string) => void;
  closeTaskDetail: () => void;

  fetchTasks: () => void;
  updateTask: (task: Task) => Promise<void>;
  addTask: (task: Omit<Task, "id">) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

export const useTaskStore = create<TaskStoreState>((set) => ({
  tasks: [],

  searchQuery: "",

  setSearchQuery: (q) => set({ searchQuery: q }),

  selectedTaskId: null,
  openTaskDetail: (id) => set({ selectedTaskId: id }),
  closeTaskDetail: () => set({ selectedTaskId: null }),

  fetchTasks: async () => {
    const data = await getTasks();
    set({ tasks: data })
  },


  updateTask: async (task: Task) => {
    const updated = await updateTask(task);

    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === updated.id ? updated : t
      )
    }));
  },


  addTask: async (task) => {
    const created = await createTask(task)

    set((state) => ({
      tasks: [created, ...state.tasks]
    }))
  },


  deleteTask: async (id: string) => {
    await deleteTaskApi(id)

    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id)
    }))
  }
}))
