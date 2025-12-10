import express from 'express'
import ejs from 'ejs'
 const app=express();
 app.set("view engine","ejs")
 const students=[{
    name:"anurag",
    marks:78
 },
 {
    name:"raghav",
    marks:56
 },
 {
    name:"anirudh",
    marks:90
 }
]
 app.get('/',(req,res)=>{
    res.render("index",{students})
 })
 app.listen(3000,()=>{
    console.log("running")
 })