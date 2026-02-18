import type { Task } from "../model/taskStore";

// обновление задач
export async function updateTask(task: Task): Promise<Task>{
  const res = await fetch(`http://localhost:3001/tasks/${task.id}`, {
    method: "PUT",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(task),
  })
  if (!res.ok) throw new Error("Failed to update task")
  return res.json();
}