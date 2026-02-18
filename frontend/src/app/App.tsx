import './styles/App.css'
import Header from '../widgets/Header/Header'
import "antd/dist/reset.css";
import TaskView from '../features/TaskView/TaskView';

function App() {

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Header />
        <main className='p-6'>
          <TaskView />
        </main>
      </div>
    </>
  )
}

export default App
