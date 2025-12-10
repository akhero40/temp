import mongoose from "mongoose";
import express from "express"

const app=express();

try{
    await mongoose.connect("mongodb://localhost:27017/alpha_team")
    mongoose.set("debug",true)
}
catch{
    console.log("error connecting")
}

const meraSchemaa=mongoose.Schema({
    name:{type:String,required:true},
    age:{type:Number, min:18},
    id:{type:String, unique:true}
})
const criminals=mongoose.model("criminal",meraSchemaa);
await criminals.collection.dropIndex("criminal_id_1");

app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }));
app.post("/inform",async(req,res)=>{
    const data=req.body;
    console.log(data)
    
   await criminals.create(data)
   res.redirect("/")
})
app.listen(3000,()=>{
    console.log("run")
})