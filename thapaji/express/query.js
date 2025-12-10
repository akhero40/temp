import express from 'express'
const app=express();
app.get('/product',(req,res)=>{
   res.send(`<h1>the ${req.query.anu} loves ${req.query.pretty}</h1>`)
    console.log(req.query); //to pass one quert:- product?anu=1, to pass multiple query, product?anu=2&pretty=3//
})
app.listen(3000,()=>{
    console.log("running")
})