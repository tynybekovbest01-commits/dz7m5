import { useEffect, useState } from 'react';
import './App.css'
import ListTask from './components/ListTask'
import axios from 'axios';
import CreateList from './components/CreateList';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {

  const [tasks, setTasks] = useState([]);

  const getTask = () => {
    axios.get('http://localhost:5000/tasks')
    .then(({data}) => setTasks(data))
    .catch((e) => console.log(e))
  }

  useEffect(() => {
    getTask();
  }, []);

  return (
    <div className='w-full h-screen flex justify-center items-center'>
      <div className='w-183.75 text-white'>
        <CreateList getTask={getTask} />
        <ListTask data={tasks} />
      </div>
      <ToastContainer />
    </div>
  )
}

export default App
