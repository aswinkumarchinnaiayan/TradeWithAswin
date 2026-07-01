import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import './App.css'
import LandingPage from './pages/Landingpage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <LandingPage/>
  )
}

export default App
