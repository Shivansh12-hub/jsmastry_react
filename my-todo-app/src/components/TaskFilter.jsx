import React from 'react'

const TaskFilter = ({currentFilter, onFilterChange}) =>
{
  
  const filters = ['completed', 'all', 'active'];


  return (
    <div>
      {filters.map((filter) => {
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-3 py-1 text-xs font-semibold rounded-md capitalize transition ${currentFilter === filter} 
          ? bg-white shadow-sm text-blue-600
          :  text-slate-500 hover:text-slate-800`}
        >
          {filter}
        </button>
      })}
    </div>
  )
}

export default TaskFilter