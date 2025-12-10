const fs = require('fs');
const path = require('path');
// File to file ya file to directory ka path yaad karta hai mtlb map ke tarah kaam karta hai

const sourceFile = path.join(__dirname, 'report.pdf');
// dirname ka mtlb hai directory name 
// report.pdf jo file copy karne hai
const backupsFolder = path.join(__dirname, 'backups');
// dirname eh file hai jis mein copy karne hai
// jab code run kare ge eh khud create ho jaye ge
const destinationFile = path.join(backupsFolder, 'report.pdf');
// destination file jo backup hai uski beech ka path

if(!fs.existsSync(sourceFile)){
    // eh check karta hai ke report.pdf file exist karte hai ya nahi
    console.log(' Error: Source file "report.pdf" not found.');
    process.exit(1); 
    // Function se exit kar jaye ga
}

if(!fs.existsSync(backupsFolder)){
    try{
        fs.mkdirSync(backupsFolder);
        // mkdir kaam karta hai directory create karne ke liye
        console.log('backups/ folder created.');
    }
    catch (err){
        console.error('Error creating backups folder:', err.message);
        process.exit(1);
    }
}

fs.copyFile(sourceFile, destinationFile, (err)=>{
    if(err){
        console.log('Error copying file:', err.message);  
    }
    else{
        console.log('File copied successfully to backups/report.pdf');
    }
});