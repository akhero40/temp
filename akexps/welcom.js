// const fs=require('fs')
// const readline=require('readline')
// const rel=readline.createInterface({
//     input:process.stdin,
//     output:process.stdout
// }) 
// rel.question("what to do want to delete? ",(file)=>{
//     if(file==='file'){
//         rel.question("Enter the file name: ",(filename)=>{
//             fs.unlinkSync(filename)
//             rel.close()
//             console.log(`File ${filename} deleted successfully!`)

//         })}
//         if(file==='folder'){
//             rel.question("Enter the folder name: ",(foldername)=>{
//                 fs.rmdir(foldername,(err)=>console.log(err?`Error deleting folder: ${err}`:`Folder ${foldername} deleted successfully!`)    )
//                 rel.close();
//             })
// }
// })
const fs = require('fs');
fs.unlink('file.txt',(err)=>{
    if(err){
       const msg=err.toString();
       console.log(msg[0]);
    }
    
})