import React, {useState} from 'react'


const TaskInput = ({onAddTodo}) => {
    const [text, setText] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(text);
        if (!text.trim()) return;
        onAddTodo(text);
        setText('');
    }
  return (
      <form className='flex mb-6 gap-2'
          onSubmit={handleSubmit}
      >
          <input
              type="text"
              placeholder='What to do'
              value={text}
              onChange={(e) => { setText(e.target.value) }}
              className='flex-1 py-2 px-2 text-slate-700 bg-slate-50 border border-slate-300'
          />
          <button 
              className='bg-blue-400 hover:bg-blue-500 text-white font-medium px-4 py-2 rounded-lg transition active:scale'
          >Add</button>
    </form>
  )
}

export default TaskInput
