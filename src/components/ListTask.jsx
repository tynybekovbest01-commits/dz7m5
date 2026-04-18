import { useState } from 'react';
import axios from 'axios';
import trash from '../assets/Trash.svg';

export default function ListTask({data, getTask}) {
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');
    const deleteTask = (id) => {
        axios.delete(`http://localhost:5000/tasks/${id}`)
        .then(() => getTask())
        .catch((e) => console.log(e))
    }

    const changeStatus = (id, newData) => {
        axios.patch(`http://localhost:5000/tasks/${id}`, newData)
        .then(() => getTask())
        .catch((e) => console.log(e))
    }

    const startEdit = (task) => {
        setEditingId(task.id);
        setEditText(task.task);
    }

    const saveEdit = (id) => {
        if (editText.trim()) {
            axios.patch(`http://localhost:5000/tasks/${id}`, { task: editText.trim() })
            .then(() => {
                getTask();
                setEditingId(null);
                setEditText('');
            })
            .catch((e) => console.log(e))
        }
    }

    const cancelEdit = () => {
        setEditingId(null);
        setEditText('');
    }
  return (
    <ul className="flex flex-col gap-6">
        {
            data?.map((task) => (
                <li className="flex justify-between border border-white bg-[#c4baba64] backdrop-blur-sm px-[33px] pt-[10px] pb-[18px] rounded-[85px]"> 
                    {editingId === task.id ? (
                        <input 
                            value={editText} 
                            onChange={(e) => setEditText(e.target.value)} 
                            className="flex-1 bg-transparent border-none outline-none text-white"
                        />
                    ) : (
                        <p>{task.task}</p>
                    )}
                    <div className='flex gap-5 items-center'>
                        {editingId === task.id ? (
                            <>
                                <button onClick={() => saveEdit(task.id)} className='text-white'>Save</button>
                                <button onClick={cancelEdit} className='text-white'>Cancel</button>
                            </>
                        ) : (
                            <>
                                <button onClick={() => startEdit(task)} className='text-white'>Edit</button>
                                <button onClick={() => changeStatus(task.id, {complete: !task.complete})} className='border border-white rounded-[50%] w-[30px] h-[30px]' style={{backgroundColor: task.complete ? '#fff' : 'transparent'}}></button>
                                <button onClick={() => deleteTask(task.id)}><img src={trash} alt="trashIcon" /></button>
                            </>
                        )}
                    </div>
                </li>
            ))
        }
    </ul>
  )
}
