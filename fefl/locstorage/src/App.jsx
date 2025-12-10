import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios";

function App() {
  const [name, setname] = useState("")
  const[c,setc]=useState("")
  const[email,setmail]=useState("")

 useEffect(()=>{
   const alpha=localStorage.getItem("name")
   const beta=localStorage.getItem("email")
   if(alpha)
    setname(alpha)
  if(beta)
    setmail(beta)
  },[])

  useEffect(()=>{
   axios.get("https://jsonplaceholder.typicode.com/users/1").then((res)=>{
    console.log(res);
    console.log(res.data.name)
    if(!localStorage.getItem("name")){
      localStorage.setItem("name",(res.data.name))
    }
    if(!email){
      setmail(res.data.email)
    }
   }).catch((err)=>console.log("error",err))
  },[])

 

  useEffect(()=>{
    localStorage.setItem("name",name)
    console.log(name)
  },[name])
 useEffect(()=>{
    localStorage.setItem("email",email)
  },[email])
  return (
    <>
    <div style={{backgroundColor:"blue"}}>
      NAME:-<input type="text" value={name}  onChange={(e)=>{
        setname(e.target.value)
      }}></input>
      <br/>

      EMAIL:-<input type="email" value={email} onChange={(e)=>{
        setmail(e.target.value)
      }}></input>
      </div>
     

    </>
  )
}

export default App
