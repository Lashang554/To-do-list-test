import React, { useState } from 'react'

function Addlist(props) {
  const [name, setName] = useState('')

  const handlelistSubmit = (e) => {
    e.preventDefault()
    const singleList = { name }

    if (name.length < 1) {
      alert('pls fill the form!')
    } else {
      alert('successfully submited')
      props.listAdd(singleList);
      setName('') 
    }
  }

  return (
    <>
      <form onSubmit={handlelistSubmit} className="max-w-md mx-auto p-4 bg-white rounded-lg shadow space-y-4">
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">To do List</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>

        <button className="w-full bg-blue-600 text-white font-medium py-2 rounded hover:bg-blue-700 transition">Add List</button>
      </form>
    </>
  )
}

export default Addlist
