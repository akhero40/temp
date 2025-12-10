import React from 'react'
import { useState } from 'react'

function App() {
  const [name, setName] = useState("")
  const [gender, setGender] = useState("")
  const [userList, setUserList] = useState([])

  
  function inputHandler(event){
    setName(event.target.value)
  }

  function submitHandler(event){
    event.preventDefault()
    let obj = {
      id: Date.now(),
      formName : name,
      formGender: gender
    }
    setUserList([...userList, obj])
    setName("")
    setGender("")
  }

  function deleteHandler(id){
    let arr = userList.filter(elem => elem.id != id)
    setUserList(arr)
  }
  
  return (
    <>
     <form onSubmit={submitHandler}>
       Name: <input value={name} type='text' onChange={inputHandler}/><br/>
       Gender: 
       <input type='radio' checked={gender == "male"} name='gender' value="male" onChange={()=>setGender("male")}/> male
       <input type='radio' checked={gender == "female"} name='gender' value= "female" onChange={()=>setGender("female")}/> female<br/>
       <button>submit</button>
      </form> 
      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
            <tr>
              <th>name</th>
              <th>gender</th>
              <th>Action</th>
            </tr>
        </thead>
        <tbody>
          {userList.map((value, index)=>{
            return (
              <tr>
                <td>{value.formName}</td>
                <td>{value.formGender}</td>
                <td><button onClick={() => deleteHandler(value.id)}>delete</button></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </>
  )
}

export default App
