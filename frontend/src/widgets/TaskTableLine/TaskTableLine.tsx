import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import TaskEditModal from "../../entities/task/ui/TaskEditModal";
import { useTaskStore, type Task } from '../../entities/task/model/taskStore';
import DeleteTask from '../../features/DeleteTask/DeleteTask';
import TaskDetailModal from '../TaskDetailModal/TaskDetailModal';
import { updateTask } from '../../entities/task/api/updateTask';

const statusKeys: Record<string, string> = { Todo: 'statusTodo', 'In Progress': 'statusInProgress', Done: 'statusDone' };

function TaskTableLine() {
  const { t } = useTranslation();
  const { tasks, fetchTasks } = useTaskStore();

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [orderedTasks, setOrderedTasks] = useState<Task[]>([])

  useEffect(() => {
    setOrderedTasks(tasks)
  }, [tasks])

  const handleTaskClick = (taskId: string) => {
    setSelectedTaskId(taskId);
    setIsDetailOpen(true);
  };

  const closeDetailModal = () => {
    setIsDetailOpen(false);
    setSelectedTaskId(null);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Цвета статусов
  const statusColors: Record<string, string> = {
    Todo: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
    "In Progress": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    Done: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  };

  return (
    <div className="p-4 sm:p-5 md:p-6 lg:p-8 xl:p-10 bg-slate-100 dark:bg-zinc-950 min-h-[calc(100vh-3rem)] sm:min-h-[calc(100vh-3.5rem)] md:min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-4.5rem)]">
      {/* Список задач */}
      <div className="flex flex-col gap-2 sm:gap-3">
        {orderedTasks.map(task => (
          <div
            draggable
            onDragStart={(e) => e.dataTransfer.setData("taskId", task.id)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const fromId = e.dataTransfer.getData("taskId")

              setOrderedTasks(prev => {
                const updated = [...prev]
                const fromIndex = updated.findIndex(t => t.id === fromId)
                const toIndex = updated.findIndex(t => t.id === task.id)

                const [moved] = updated.splice(fromIndex, 1)
                updated.splice(toIndex, 0, moved)

                updated.forEach((t, index) => {
                  updateTask({ ...t, order: index })
                })

                return updated
              })

            }}
            key={task.id}
            onClick={() => handleTaskClick(task.id)}
            className="
              group p-3 sm:p-4
              bg-white dark:bg-zinc-900
              rounded-lg sm:rounded-xl
              border border-slate-200 dark:border-zinc-800
              shadow-sm dark:shadow-[0_2px_16px_0_rgba(0,0,0,0.4)]
              hover:border-slate-300 dark:hover:border-zinc-600
              hover:shadow-md dark:hover:shadow-[0_4px_32px_0_rgba(0,0,0,0.6)]
              hover:bg-slate-50 dark:hover:bg-zinc-800/70
              transition-all duration-200 ease-in-out
              flex justify-between items-center gap-3 sm:gap-4
            "
          >
            {/* Текст задачи */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
                <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-zinc-100 block truncate min-w-0">
                  {task.title}
                </span>

                {/* Лейбл статуса */}
                <span className={`text-[10px] sm:text-xs font-medium px-1.5 sm:px-2 py-0.5 rounded-full shrink-0 ${statusColors[task.status]}`}>
                  {t(statusKeys[task.status])}
                </span>
              </div>

              <span className="text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400 mt-1 block line-clamp-2 sm:line-clamp-none">
                {task.description}
              </span>
            </div>

            {/* Действия */}
            <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
              <DeleteTask taskId={task.id} />
              <TaskEditModal taskId={task.id} />
            </div>
          </div>
        ))}
      </div>

      {/* Модалка с деталями */}
      {selectedTaskId && (
        <TaskDetailModal
          taskId={selectedTaskId}
          isOpen={isDetailOpen}
          onClose={closeDetailModal}
        />
      )}
    </div>
  );
}

export default TaskTableLine;