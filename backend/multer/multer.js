const express=require('express');
const app=express();
const multer=require("multer");
const path=require("path")
//for running ejs file
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
const store=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"./upload")
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+path.extname(file.originalname))

    }

})
const uploa=multer({storage:store,fileFilter:filterfile})
app.get("/",(req,res)=>{
    res.render("upload");
})
app.post("/upload",uploa.single("anurag"),(req,res)=>{
    res.send("image uploaded");
})
app.listen(3000,'0.0.0.0',()=>{
    console.log("running");
})
//filter
function filterfile(req,file,cb){
    const filetype=/jpg|jpeg|png/
    //checking the xt name
    const extname=filetype.test(path.extname(file.originalname).toLowerCase())
    const minetype=filetype.test(file.mimetype)
    if(extname && minetype){
        cb(null,true)
    }
    else{
        cb(console.log("only jpg and jpeg allowed"),true)
    }
}