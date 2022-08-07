import './App.css'
import Board from './components/Board'
import Input from './components/Input'
import { useState } from 'react'

function App() {

  const [tasklist, setTaskList] = useState([])
  console.log(tasklist)

  return (
    <>
      <div className='flex flex-col items-center justify-center py-8 gap-4'>
        <h1 className='text-xl font-semibold '>
          To-Do-App
        </h1>
        <Input tasklist={tasklist} setTaskList={setTaskList} /></div>
      <div>
        <div className='flex flex-col gap-4 sm:grid sm:grid-cols-3 px-4 sm:px-8 md:px-10 lg:px-12 '>
          {tasklist.map((task, index) =>
            <Board
              key={index}
              index={index}
              task={task}
              tasklist={tasklist}
              setTaskList={setTaskList}
            />
          )}
        </div>
      </div >
    </>
  )
}

export default App
