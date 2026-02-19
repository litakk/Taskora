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
        <main className='p-6'>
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
