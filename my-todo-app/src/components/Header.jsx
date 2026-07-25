import React from 'react'

const Header = ({totalTask=0, completedTask = 0}) => {
    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric',
    });
  return (
      <header className='mb-6 text-center border-b border-slate-100 pb-4'>
          <p className='text-xs font-semibold uppercase tracking-wider text-slate-400 pb-2' >
              {today}
          </p>
          <h1 className='text-3xl font-extrabold text-slate-500 tracking-tight'>My Task Manager</h1>
          <p className="text-sm text-slate-500 mt-2">
              {totalTask===0 ? 'Realax, All done' : ` Completed ${completedTask} out of ${totalTask}`}
          </p>
    </header>
  )
}

export default Header
