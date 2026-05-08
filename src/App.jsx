// import { useState } from 'react'
import './App.css'
import Login from './Pages/Login'
import { BrowserRouter , Routes, Route } from "react-router-dom";
import Dashboard from './Pages/Dashboard';
function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}></Route>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
