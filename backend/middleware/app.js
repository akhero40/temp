const express=require("express");
const app=express;
const multer=require("multer");
app.listen(3000);
app.get ('./user',(res,req)=>{
    res.sendFile('user.html',{root: "."});
})
app.post('./register',(req,res)=>{


})

