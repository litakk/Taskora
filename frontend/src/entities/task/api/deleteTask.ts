// удаляем задачу
export async function deleteTaskApi(id: string) {
  const res = await fetch(`http://localhost:3001/tasks/${id}`, {
    method: "DELETE",
  })

  if (!res.ok) throw new Error("Failed to delete task");

}