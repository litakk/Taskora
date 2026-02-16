import { useEffect, useState } from 'react';
import Modal from "../../shared/ui/Modal"

interface Task {
  id: string;
  title: string;
  status: "Todo" | "In Progress" | "Done";
}

function TaskTable() {

  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const fetchReq = async () => {
      const req = await fetch("http://localhost:3001/tasks")
      const data = await req.json()
      setTasks(data)
    }
    fetchReq()
  }, [])

  return (
    <div className="
      flex flex-col sm:flex-row gap-4 sm:gap-5 lg:gap-6 
      p-4 sm:p-5 lg:p-6 xl:p-8
      overflow-x-auto overflow-y-visible
      bg-slate-50 dark:bg-slate-950
      min-h-[calc(100vh-4.5rem)]
    ">
      {tasks.map(task => (
        <div 
          key={task.id} 
          className="
            flex flex-col gap-3
            w-full sm:min-w-[280px] sm:max-w-[280px] md:min-w-[320px] md:max-w-[320px] lg:min-w-[340px] lg:max-w-[340px]
          "
        >
          {/* Status Header */}
          <div className="
            px-4 py-3
            bg-slate-100 dark:bg-slate-800
            rounded-md
            text-center font-medium text-sm tracking-wide uppercase
            text-slate-600 dark:text-slate-400
            border-b-2 border-slate-300 dark:border-slate-700
          ">
            {task.status}
          </div>

          {/* Task Card */}
          <div className="
            group
            p-4 sm:p-5
            bg-white dark:bg-slate-900
            rounded-lg
            shadow-[0_1px_3px_0_rgba(0,0,0,0.08)]
            hover:shadow-[0_4px_12px_0_rgba(0,0,0,0.12)]
            dark:shadow-[0_1px_3px_0_rgba(0,0,0,0.3)]
            dark:hover:shadow-[0_4px_12px_0_rgba(0,0,0,0.4)]
            transition-all duration-200 ease-out
            cursor-pointer
            flex justify-between items-start gap-3
            border border-slate-200 dark:border-slate-800
            hover:border-slate-300 dark:hover:border-slate-700
            hover:-translate-y-0.5
          ">
            <span className="
              text-slate-900 dark:text-slate-100 
              font-normal text-[15px] leading-relaxed
              flex-1
            ">
              {task.title}
            </span>
            <div className="flex-shrink-0 pt-0.5">
              <Modal />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TaskTable