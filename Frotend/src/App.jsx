import React from 'react'
import Register from './Components/Register'
import Login from './Components/Login'
import Profile from './Components/Profile'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <Routes>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/Register' element={<Register/>}/>
      <Route path='/Profile' element={<Profile/>}/>
    </Routes>
  )
}

export default App
