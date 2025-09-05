import React, { useState } from 'react'
import Addlist from '../component/Addlist'
import { Link } from 'react-router'
import { MdDelete, MdEdit } from 'react-icons/md'

const Home = () => {

  const initialList = [

  ]

  const [list, setList] = useState(initialList)
  const dataFromLocalStorage = JSON.parse(localStorage.getItem('lists'))

  const handleListAdd = (singleList) => {
    const updatedData = [singleList, ...list]
    setList(updatedData)
    console.log('updated data', updatedData)
    localStorage.setItem('lists', JSON.stringify(updatedData))
  }

  const handleAllDelete = () => {
    localStorage.clear()
    location.reload()
  }

  const handleSingleDelete = (i) => { 
    const dataFromLocalStorage = JSON.parse(localStorage.getItem('lists'))
    dataFromLocalStorage.splice(i,1)
    localStorage.setItem('lists', JSON.stringify(dataFromLocalStorage) )
    location.reload()
  }

  const toggleCompleted = (i) => {
    const dataFromLocalStorage = JSON.parse(localStorage.getItem('lists')) || []
    if (!dataFromLocalStorage[i]) return
    dataFromLocalStorage[i].completed = !dataFromLocalStorage[i].completed
    localStorage.setItem('lists', JSON.stringify(dataFromLocalStorage))
    setList([...dataFromLocalStorage])
  }


  return (
    <div className="max-w-5xl mx-auto p-4 space-y-6">

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My Lists</h1>
        <button onClick={handleAllDelete} className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition">All List Delete<MdDelete /></button>
      </div>

      <Addlist listAdd={handleListAdd} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {dataFromLocalStorage?.map((data, i) => (
          <div key={i} className="border rounded-lg overflow-hidden shadow bg-white">
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-3">
                <input type="checkbox" checked={!!data?.completed} onChange={() => toggleCompleted(i)} className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <div className="flex-1">
                  <Link to={`/${i}`}> <h2 className={`text-lg font-medium hover:underline ${data?.completed ? 'line-through text-gray-400' : ''}`}>{data?.name}</h2></Link>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700">
                  <MdEdit/>
                </button>
                <button onClick={ () => handleSingleDelete(i)} className="inline-flex items-center gap-1 text-red-600 hover:text-red-700">
                  <MdDelete/>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Home
