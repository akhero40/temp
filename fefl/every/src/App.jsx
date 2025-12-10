import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  const ak=document.getElementById('dj')
  const j=()=>{
ak.type="password"
  }

  return (
    <>
    <input id="dj" type="text"></input>
    <button onClick={j}></button>
    </>
  )
}

export default App
