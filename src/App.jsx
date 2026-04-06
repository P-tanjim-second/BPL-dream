import { useState } from 'react'
import './App.css'
import Hero from './Components/Hero/Hero'
import Navbar from './Components/Navbar/Navbar'
import Players from './Components/Players/Players'
import GlassNav from './GlassNav'
import { ToastContainer } from 'react-toastify'

function App() {
  const [coin, setCoin] = useState(50000000)

  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Hero></Hero>
      <Players coin={coin} setCoin={setCoin}></Players>
      <GlassNav></GlassNav>
      <ToastContainer></ToastContainer>
    </>
  )
}

export default App
