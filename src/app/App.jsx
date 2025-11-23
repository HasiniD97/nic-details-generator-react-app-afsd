import { useState } from 'react'
import './App.css'
import FirstPage from '../pages/FirstPage/FirstPage'
import SecondPage from '../pages/SecondPage/SecondPage'
import { Navigate, Route, Routes } from 'react-router-dom'

function App() {

  return (
    <>
      <div>
       <Routes>
        <Route path='*' element={<Navigate to={'/firstPage'}/>}/>
        <Route path='/firstPage' element={<FirstPage/>}/>
        <Route path='/secondPage' element={<SecondPage/>}/>
       </Routes>
      </div>
    </>
  )
}

export default App
