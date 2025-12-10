import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import axios from 'axios'

function App() {
  const [name, setname] = useState("")
  const [email,setmail]=useState("")
  useEffect(async()=>{
    let res=await fetch("https://jsonplaceholder.typicode.com/users/1")
    console.log(res)
    let data=await res.json();
    console.log(data)
    setname(data.name)
    setmail(data.email)

  },[])

  return (
    <>
      <h1>the name is {name}</h1>
      <h1>the mail is {email}</h1>
    </>
  )
}

export default App
