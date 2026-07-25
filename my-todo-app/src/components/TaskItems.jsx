import React from 'react'

const TaskItems = ({todo,onToggle, onDelete}) => {
  return (
    <li className='flex items-center justify-between p-3 bg-slate-50 border-slate-200 rounded-lg hover:border-slate-300 transition '>
      <div className='flex items-center gap-3'>
        <input
          type='checkbox'
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className='h-4 w-4 cursor-pointer accent-blue-600 rounded'
        />

        <span className={`text-sm font-medium transition 
          ${todo.completed ? 'line-through text-slate-400' : 'text-slate-700'}
          `}>
          {todo.text}
        </span>
      </div>
      <button
        onClick={()=>onDelete(todo.id)}
        className='text-red-500 Hover:text-red-700 text-xs font-semibold px-2 py-1 rounded hover:bg-red-50 transition'>
        Delete
      </button>
    </li>
  )
}

export default TaskItems
