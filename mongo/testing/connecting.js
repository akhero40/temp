const{MongoClient}=require("mongodb");
const express=require("express")
const app=express();
let Db;

//function to connect to mongo server
const connectDb=async()=>{
    try{
         const client= new MongoClient("mongodb://localhost:27017")
         await client.connect()
         //either connect or make a new datbase
         Db=client.db("sectionA")
         

    }
    catch(err){
        console.log(err)
    }

}
connectDb();
app.get("/",async(req,res)=>{
    let resDb=await Db.collection("userA")
    resDb.insertOne({name:"anurag",phone:9835})
    console.log(resDb)
    res.send("hell connected")
})
app.listen(3002,()=>{
    console.log("ruuning on ");
})