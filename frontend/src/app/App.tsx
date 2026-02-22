import './styles/App.css'
import Header from '../widgets/Header/Header'
import "antd/dist/reset.css";
import TaskView from '../features/TaskView/TaskView';
import { useTaskStore } from '../entities/task/model/taskStore';
import TaskDetailModal from '../widgets/TaskDetailModal/TaskDetailModal';

function App() {
  const selectedTaskId = useTaskStore((s) => s.selectedTaskId);
  const closeTaskDetail = useTaskStore((s) => s.closeTaskDetail);

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Header />
        <main className="p-4 sm:p-5 md:p-6 lg:p-8 xl:p-10">
          <TaskView />
        </main>

        {selectedTaskId && (
          <TaskDetailModal
            taskId={selectedTaskId}
            isOpen={true}
            onClose={closeTaskDetail}
          />
        )}
      </div>
    </>
  )
}

export default App
