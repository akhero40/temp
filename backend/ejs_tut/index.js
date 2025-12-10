const express=require('express')
const app=express()
const ejs=require('ejs')
const dat={
    name:"anurag",
    age:89}
app.get("/",(req,res)=>{
    res.render("index.ejs",{dat})
})
app.set("view engine","ejs")
app.listen(3001,()=>{
    console.log("server running")
});