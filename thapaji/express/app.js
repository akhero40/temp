import express from 'express';
import {PORT} from "./env.js"
import path from 'path'
const app=express();
//app.use(express.static('public'))//by doing so we can use css file directly int it, dont need to writ lin 6-18
app.get("/",(req,res)=>{
    console.log(import.meta.url);
    const __filename=new URL(import.meta.url).pathname;
    console.log(__filename);//absolute filepath, y creating instance of url.
    const pat=path.join(import.meta.dirname,"public","index.html");
    

    res.sendFile(pat);

})
app.get("/style.css",(req,res)=>{
    const pay=path.join(import.meta.dirname,'public',"style.css");
    res.sendFile(pay);
})
app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`);
    
})