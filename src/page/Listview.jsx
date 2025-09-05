import React from 'react'
import { useParams } from 'react-router'

function Listview() {
  const { id } = useParams()
  const allData = JSON.parse(localStorage.getItem('lists'))
  const singleData = allData?.[id]

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">List View</h1>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 space-y-4">
          <h2 className="text-2xl font-medium">{singleData?.name}</h2>
          {singleData?.completed && (
            <span className="inline-block text-sm px-3 py-1 rounded bg-green-100 text-green-700">Completed</span>
          )}
        </div>
      </div>
    </div>
  )
}

export default Listview
