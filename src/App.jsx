
import { Route, Routes } from 'react-router'
import './App.css'
import Home from './page/Home'
import Listview from './page/Listview'

function App() {

  return (
    <>
    <Routes>
      <Route path='' element={<Home/>} />
      <Route path='/:id' element={<Listview/>} />
    </Routes> 
    </>
  )
}

export default App
