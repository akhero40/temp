import express from 'express'
const app=express();

app.get("/about/:id/:roll",(req,res)=>{
    const anu=req.params.id.replace(/[1,2]/g,0,7);
    res.send(`<h1>${req.params.roll} is not visited by ${anu}`)

})
app.listen(3000,()=>{
    console.log("running");
})