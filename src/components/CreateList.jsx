import { useRef } from 'react';
import plus from '../assets/Plus.svg';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function CreateList({getTask}) {

    const inputRef = useRef();

    const createTask = () => {
        const text = inputRef.current.value.trim();
        if (!text) {
            toast.error('Поле не может быть пустым');
            return;
        }
        axios.post('http://localhost:5000/tasks', {task: text, complete: false})
        .then(() => {
            getTask();
            inputRef.current.value = '';
        })
        .catch((e) => console.log(e))
    }
  return (
    <div className='flex justify-between gap-15 mb-[74px]'>
        <input 
            ref={inputRef}
            type="text" 
            className='w-full border border-white bg-[#c4baba64] backdrop-blur-sm px-[33px] pt-[10px] pb-[18px] rounded-[7px]'
        />
        <button onClick={createTask} className='w-[55px] h-[50px] border border-white rounded-[85px]'><img src={plus} alt="plusIcon" className='w-full h-full object-contain' /></button>
    </div>
  )
}
