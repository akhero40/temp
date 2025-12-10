const fs = require('fs');
const path = require('path');

const mypath = path.join(__dirname,"ak")
if(!fs.existsSync(mypath)){
    console.log("Folder does not exists")
    process.exit(1);
}

fs.readdirSync(mypath,{withFileTypes:true}).forEach((e)=>{
    if(e.isFile()){
        console.log(e.name);
    }
})