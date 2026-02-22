import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import TaskEditModal from "../../entities/task/ui/TaskEditModal";
import { useTaskStore, type Task } from '../../entities/task/model/taskStore';
import DeleteTask from '../../features/DeleteTask/DeleteTask';

const statusKeys: Record<string, string> = { Todo: 'statusTodo', 'In Progress': 'statusInProgress', Done: 'statusDone' };

function TaskTable() {
  const { t } = useTranslation();
  const { tasks, fetchTasks, openTaskDetail, updateTask } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, []);

  const columns = {
    Todo: tasks.filter(t => t.status === "Todo"),
    "In Progress": tasks.filter(t => t.status === "In Progress"),
    Done: tasks.filter(t => t.status === "Done"),
  };

  const [dragOver, setDragOver] = useState<string | null>(null)

  return (
    <div className="
      flex flex-col
      p-4 sm:p-5 md:p-6 lg:p-8 xl:p-10
      bg-slate-100 dark:bg-zinc-950
      min-h-[calc(100vh-3rem)] sm:min-h-[calc(100vh-3.5rem)] md:min-h-[calc(100vh-4rem)] lg:min-h-[calc(100vh-4.5rem)]
    ">
      <div
        className="
        flex justify-center flex-col sm:flex-row gap-4 sm:gap-5 md:gap-6 lg:gap-8 xl:gap-10
        overflow-x-auto overflow-y-visible
      ">
        {Object.entries(columns).map(([status, columnTasks]) => (
          <div
            key={status}
            onDragOver={(e) => e.preventDefault()}
            onDragEnter={() => setDragOver(status)}
            onDragLeave={() => setDragOver(null)}

            onDrop={(e) => {
              const taskId = e.dataTransfer.getData("taskId")
              const task = tasks.find(t => t.id === taskId)
              if (task && task.status !== status) {
                updateTask({ ...task, status: status as Task["status"] })
              }
              setDragOver(null)
            }}

            className={`
              flex flex-col gap-2 sm:gap-3
              w-full min-w-[260px] max-w-full sm:min-w-[280px] sm:max-w-[280px] md:min-w-[300px] md:max-w-[300px] lg:min-w-[340px] lg:max-w-[340px] xl:min-w-[360px] xl:max-w-[360px]
               ${dragOver === status ? "bg-blue-50 dark:bg-blue-900/20 rounded-xl" : ""} `}>
            {/* Заголовок статуса */}
            <div className="
              px-4 py-2 sm:px-5 sm:py-3 md:px-5 md:py-3
              bg-white dark:bg-zinc-900
              rounded-lg sm:rounded-xl
              text-center font-semibold text-[10px] sm:text-xs tracking-widest uppercase
              text-slate-500 dark:text-zinc-400
              border border-slate-200 dark:border-zinc-800
              shadow-sm dark:shadow-[0_0_0_1px_rgba(255,255,255,0.03)]
            ">
              {t(statusKeys[status])}
            </div>

            {/* Карточки задач */}
            <div className="flex flex-col gap-2 sm:gap-3">
              {columnTasks.map(task => (
                <div
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData("taskId", task.id)}
                  onClick={() => openTaskDetail(task.id)}
                  key={task.id}
                  className="
                    group p-4 sm:p-5
                    bg-white dark:bg-zinc-900
                    rounded-xl sm:rounded-2xl
                    border border-slate-200 dark:border-zinc-800
                    shadow-sm dark:shadow-[0_2px_16px_0_rgba(0,0,0,0.4)]
                    hover:border-slate-300 dark:hover:border-zinc-600
                    hover:shadow-md dark:hover:shadow-[0_4px_32px_0_rgba(0,0,0,0.6)]
                    hover:bg-slate-50 dark:hover:bg-zinc-800/70
                    transition-all duration-200 ease-in-out
                    flex justify-between items-start gap-3 sm:gap-4
                  "
                >
                  {/* Текст задачи */}
                  <div className="flex-1 min-w-0">
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-zinc-100 leading-snug block truncate">
                      {task.title}
                    </span>
                    <span className="text-slate-500 dark:text-zinc-400 text-[11px] sm:text-xs leading-relaxed mt-1 sm:mt-2 block line-clamp-2 sm:line-clamp-none">
                      {task.description}
                    </span>
                  </div>

                  {/* Кнопки действий */}
                  <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
                    <DeleteTask
                      taskId={task.id} />
                    <TaskEditModal taskId={task.id} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskTable;