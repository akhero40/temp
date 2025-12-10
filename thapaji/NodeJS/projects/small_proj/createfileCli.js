const fs=require('fs');
const readline=require('readline');
const path=require("path");
const rel=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

const menu=()=>{
    var fil="";
  
rel.question("name ur file name ",(task)=>{
        fil=task;
        var detail="";
         rel.question("enter details: ",(det)=>{
        detail=det;
        const newp=path.join(__dirname,`${fil}.txt`);
        fs.writeFileSync(newp,`${detail}`);
    console.log("added");
    rel.close();

    })
        
    })
    
    
   
    
    
}
menu();
//did using readline and commonjs
