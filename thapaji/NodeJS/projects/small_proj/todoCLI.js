import { log } from "console";
import readline from "readline";
const rel=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const todos=[];
const menu=()=>{
    console.log("\n 1:add a task ");
    console.log("2:view Tasks");
    console.log("3:exit ")
    rel.question("choose an option ",handleinput)
}

const handleinput=(option)=>{
     if(option=='1'){
        rel.question("enter a task:- ",(task)=>{
            todos.push(task);
            console.log("task addeD:", task);
            menu();
        })
     }
     if(option=='2'){
        console.log("\n your tasks");
        todos.forEach((d,i)=>{
            console.log(`${i+1}: ${d}`);
        })
        menu();
     }
     if(option=='3'){
        console.log("good bye mf");
        rel.close();
     }
} 
menu();