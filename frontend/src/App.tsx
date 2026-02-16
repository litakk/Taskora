import './App.css'
import TasksTable from './features/TaskTable/TaskTable'
import Header from './widgets/Header/Header'
import "antd/dist/reset.css";

function App() {

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Header />
        <main className='p-6'>
          <TasksTable/>
        </main>
      </div>
    </>
  )
}

export default App
