import { useEffect, useState } from 'react';
import TaskEditModal from "../../entities/task/ui/TaskEditModal";
import { useTaskStore, type Task } from '../../entities/task/model/taskStore';
import DeleteTask from '../../features/DeleteTask/DeleteTask';

function TaskTable() {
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
      p-5 sm:p-6 lg:p-8 xl:p-10
      bg-slate-100 dark:bg-zinc-950
      min-h-[calc(100vh-4.5rem)]
    ">
      <div
        className="
        flex justify-center flex-col sm:flex-row gap-5 sm:gap-6 lg:gap-8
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
              flex flex-col gap-3
              w-full sm:min-w-[290px] sm:max-w-[290px] md:min-w-[320px] md:max-w-[320px] lg:min-w-[360px] lg:max-w-[360px]
               ${dragOver === status ? "bg-blue-50 dark:bg-blue-900/20 rounded-xl" : ""} `}>
            {/* Status Header */}
            <div className="
              px-5 py-3
              bg-white dark:bg-zinc-900
              rounded-xl
              text-center font-semibold text-xs tracking-widest uppercase
              text-slate-500 dark:text-zinc-400
              border border-slate-200 dark:border-zinc-800
              shadow-sm dark:shadow-[0_0_0_1px_rgba(255,255,255,0.03)]
            ">
              {status}
            </div>

            {/* Task Cards */}
            <div className="flex flex-col gap-3" >
              {columnTasks.map(task => (
                <div
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData("taskId", task.id)}
                  onClick={() => openTaskDetail(task.id)}
                  key={task.id}
                  className="
                    group p-5
                    bg-white dark:bg-zinc-900
                    rounded-2xl
                    border border-slate-200 dark:border-zinc-800
                    shadow-sm dark:shadow-[0_2px_16px_0_rgba(0,0,0,0.4)]
                    hover:border-slate-300 dark:hover:border-zinc-600
                    hover:shadow-md dark:hover:shadow-[0_4px_32px_0_rgba(0,0,0,0.6)]
                    hover:bg-slate-50 dark:hover:bg-zinc-800/70
                    transition-all duration-200 ease-in-out
                    flex justify-between items-start gap-4
                  "
                >
                  {/* Текст задачи */}
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-semibold text-slate-800 dark:text-zinc-100 leading-snug block truncate">
                      {task.title}
                    </span>
                    <span className="text-slate-500 dark:text-zinc-400 text-xs leading-relaxed mt-2 block">
                      {task.description}
                    </span>
                  </div>

                  {/* Кнопки действий */}
                  <div className="flex items-center gap-1 shrink-0">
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