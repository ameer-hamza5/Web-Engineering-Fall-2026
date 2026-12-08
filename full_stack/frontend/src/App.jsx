import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import StudentManagement from './components/student'

function App() {
  

  return (
    <>
      <div className="App">
        <h1>Student Management System</h1>
        <StudentManagement />
      </div>
      
    </>
  )
}

export default App
