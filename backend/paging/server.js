const express=require('express')
const app=express()
// 'const product=[{id:1,proName:"pro1"},
// {id:2,proName:"pro2"}]'

const product=require("./product.js")
console.log(product)
app.get("/products",(req,res)=>{
   // res.send("heloo")
    const limit=parseInt(req.query.limit)||10
    const page=parseInt(req.query.page)||1
    const strt=(page-1)*limit;
    const end=(page*limit)-1;
    const resu={}
     resu.data=product.slice(strt,end)
     res.json(resu)
})
app.listen(6969,()=>{
    console.log("running")
})
//