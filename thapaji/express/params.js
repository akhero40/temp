import express from 'express'
const app=express();
app.get("/contact/:username/article/:slug",(req,res)=>{
    console.log(req.params);
    // console.log(req.params.slug);
    const rmoveDash=req.params.slug.replace(/-/g," ")//if slug contains - , it will replace it with " ",g denotes global
    // console.log(rmoveDash);
    res.send(`<h1>this is ${rmoveDash} by ${req.params.username} </h1>`)
})
app.listen(3000,()=>console.log("server on 3000"))