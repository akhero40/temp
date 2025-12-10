import mongoose from "mongoose"
try{
    await mongoose.connect("mongodb://localhost:27017/monggose_db")
    //mongoose.set("debug",true)
}
catch(err){
    console.log("eroor aara hai")

    process.exit();
}


//creating schema
const userSchema=mongoose.Schema({
    name:{type:String, required:true},
    age:{type:Number,min:18},
    email:{type:String, required:true, unique:true},
    createdAt:{type:Date,default:Date.now()}
})
//creating a model

const users=mongoose.model("user",userSchema)//user is a collection name, and will be stored in plural form in db.
 await users.create({name:"rathore",age:89,email:"ta@email.com"})

 await mongoose.connection.close();