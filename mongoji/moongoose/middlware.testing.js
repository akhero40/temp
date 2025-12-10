import mongoose from "mongoose";
try{
    await mongoose.connect("mongodb://localhost:27017/rangadariBoys")
}
catch(err){
    console.log(err);
    process.exit()
}
const schemaa=mongoose.Schema({
    name:{type:String,required:true},
    Number_of_cases:{type:Number},
    created_at:{type:Date,default:Date.now()}
})
schemaa.pre(["updateOne","updateMany","findOneAndUpdate"],function(n){
    this.set({created_at:Date.now()})
    n();
})
const user=mongoose.model("apradhi",schemaa)
//await user.create({name:"vishal mahto",Number_of_cases:9})
//await user.updateOne({Number_of_cases:12},{$set:{name:"unavailable"}})
//const val=await user.find({Number_of_cases:{$gt:8}})
const val=await user.find();
console.log(val)
mongoose.connection.close();