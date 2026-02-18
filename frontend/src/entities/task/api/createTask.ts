import type { Task } from "../model/taskStore";

// создаём новую задачу
export async function createTask(task: Omit<Task, "id">): Promise<Task> {
  const res = await fetch("http://localhost:3001/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });

  if (!res.ok) throw new Error("Failed to create task");

  return res.json(); 
}