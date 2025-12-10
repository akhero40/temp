import express from "express"
import { MongoClient } from "mongodb"

const app=express()
app.set("view engine","ejs")
let collection;
app.use(express.urlencoded({ extended: true }));

const connectdb=async()=>{
    const client=new MongoClient("mongodb://localhost:27017")
    await client.connect();
    const db=client.db("assignmenntDb")
    collection=db.collection("students");
      console.log("connected")
}
try{
    connectdb();
}catch(err){
    console.log("not connected")
}

app.get("/",async(req,res)=>{

    const cursor=await collection.find().toArray();
    const students=cursor.slice(0,7);
    res.render("index",{students})
})
app.post("/",async(req,res)=>{
    const data=req.body;
    console.log(data);
    await collection.insertOne(data);
    res.redirect("/")
    
})
app.post("/update",async(req,res)=>{
    const dat=req.body;
    await collection.updateOne({id:dat.idtoupdate},{$set:{marks:dat.markstoupdate}})
    res.redirect("/")
})
app.post("/delete",async(req,res)=>{
    const dat=req.body;
    await collection.deleteOne({id:dat.idtoupdate})
    res.redirect("/")
})
app.listen(3000,()=>{
    console.log("running")
})