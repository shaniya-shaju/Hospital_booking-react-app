import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import RegisterPatient from './Components/RegisterPatient'
import SearchPatient from './Components/SearchPatient'
import DischargePatient from './Components/DischargePatient'
import Navigation from './Components/Navigation'
import PatientView from './Components/ViewPatient'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Routes>
       <Route path='/' element={<RegisterPatient/>} />
       <Route path='/search' element={<SearchPatient/>} />
       <Route path='/delete' element={<DischargePatient/>} />
       <Route path='/view' element={<PatientView/>} />
       </Routes></BrowserRouter>
     
    

    </>
  )
}

export default App
