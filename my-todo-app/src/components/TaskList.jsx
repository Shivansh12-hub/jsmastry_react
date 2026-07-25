import React from 'react'
import TaskInput from './TaskInput'
import TaskItems from './TaskItems'

const TaskList = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return  
    <p className='text-center text-slate-400 text-sm py-6'>
      No Task found in this view
    </p>
  }
  return (   
    <div>
      <ul className = 'space-y-2'>
        {todos.map((todo) => (
          <TaskItems
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  )
}

export default TaskList
