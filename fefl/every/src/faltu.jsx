import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [list, setl] = useState([])
  const[naam,setnaam]=useState("")
  const[ed,seted]=useState("")
function handle(e){
  e.preventDefault()
  const obj={
    name:naam,
    id:ed
  }
  setl(liist=>[...liist,obj])
 

}
  useEffect(() => {
    localStorage.setItem('lists', JSON.stringify(list));
  }, [list]);

useEffect(()=>{
const a=localStorage.getItem('lists')
if(a)
setl(JSON.parse(a));
},[])
  

  return (
    <>
    <form onSubmit={handle}>
    Name:- <input type="text" value={naam} onChange={(e)=>{
      setnaam(e.target.value)
    }}/>
    ID:-<input type="text" value={ed} onChange={(e)=>seted(e.target.value)}/>
    <button>click me</button>
</form>
<table border={1}>
  <tbody>
     {list &&
    list.map((val)=>{
     return(
      <tr>
      <td>{val.name}</td>
      <td>{val.id}</td>
      </tr>
     )
    })
  }
  </tbody>
</table>
      
    </>
  )
}

export default App
