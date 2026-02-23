import type { Task } from "../model/taskStore";

// получение задач
export async function getTasks() {
  const res = await fetch("http://localhost:3001/tasks");

  if (!res.ok) {
    throw new Error("Failed to fetch tasks");
  }
  const data = await res.json();
  return data.sort((a: Task, b: Task) => a.order - b.order);
}
