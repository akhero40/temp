import express from "express"
import {MongoClient} from "mongodb"

const app=express()
app.use(express.static("public"))
app.use(express.urlencoded())

let collection;

const connectdb=async()=>{
const client=await new MongoClient("mongodb://localhost:27017")
const db= await client.db("newDatabase")
collection=await db.collection("data");
console.log("conncted")
}
connectdb();
app.post("/submit",async(req,res)=>{
    const dat=req.body
    const{name,age}=req.body
   

     const curso=await collection.find().toArray()

     const exist=collection.findOne({age:age})
     if(exist)
        return res.send("fcuk u")
    //  const raven=curso.map((obj)=>{
    //     if(obj.age==age)
    //         return res.send("fuck off")
    //  })
     
    await collection.insertOne(dat)
    res.redirect("/view");
})
app.get("/view",async(req,res)=>{
    const cursor=await collection.find().toArray();
    res.send(cursor);
})

app.listen(3000,()=>{
    console.log("run")
})