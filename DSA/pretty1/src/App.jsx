import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const students = [
    { id: 1, name: "Alice", age: 20, grade: "A" },
    { id: 2, name: "Bob", age: 22, grade: "B" },
    { id: 3, name: "Charlie", age: 19, grade: "A" },
    { id: 4, name: "David", age: 21,grade:"C"}
  ];
  function show(name,age)
  {
    console.log(name)
  }
  return (
    
    <>

     { /*<select name="" id="">
        <option value="1">select</option>
        {
          
        }
      </select>
    </>*/}
    <div id='div1'></div>
     <select name="drop">
            <option value="select" selected>select option</option>
                {
                  students.map((students) => 
                    <option value={students.name} onChange={() => setSelectOption(students.id)}>
                      {students.name}
                    
                    </option>
                  )
                }
                
            </select>

    </>
  )
}

export default App