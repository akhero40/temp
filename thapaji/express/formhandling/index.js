import express from 'express'
const app=express();
app.use(express.static('public'))
//app.use(express.urlencoded());//it parse, but we use extebde:true for complex parsing, using 'qs' library
app.use(express.urlencoded({extended:true}))
app.get("/asingh",(req,res)=>{//this is get method, like when form is submitted, it by default uses 'get' method, and so when we make
    console.log(req.query);// app.get to get to that route, and then use req.query, bca on submitting, it shows up there in query position
    //like localhost::3000/?name="anu"&msg="greTA"; NOW FOR PRIVACY CONCER N WE USE post METHOD IN FORM.
})

// app.post('/asingh',(req,res)=>{
//     console.log(req.body);
//     res.redirect("/");
// })
app.listen(9000,(err)=>{
   console.log("running");
})