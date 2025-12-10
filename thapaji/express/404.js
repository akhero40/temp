import express from 'express'
const app=express();
app.get('/',(req,res)=>{
    res.send(`<h1>anura is villain`);
})
app.use((req,res)=>{
    res.status(404);
    res.send("not found, by anurag's server");

})
app.listen(3000,()=>{
    console.log("runnig");
})