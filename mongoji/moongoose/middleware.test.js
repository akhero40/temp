import mongoose from "mongoose"
try{
    await mongoose.connect("mongodb://localhost:27017/monggose_db")
    mongoose.set("debug",true)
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
    createdAt:{type:Date,default:Date.now()},
       updatedAt:{type:Date,default:Date.now()
    }
})
//middleware should be written above of model
// userSchema.pre("save",function(next){//this will run (only) before save, but we are not using save anywhere here
//     this.set({updatedAt:Date.now()})
//     next();//runs the remaning written code
// })
userSchema.pre(["updateOne","updateMany","findOneAndUpdate"],function(next){
    this.set({updatedAt:Date.now()})
    next()
})



//creating a model

const users=mongoose.model("user",userSchema)//user is a collection name, and will be stored in plural form in db.
 //await users.create({name:"rathore",age:89,email:"ta@email.com"})
 await users.updateOne({email:"ta@email.com"},{$set:{age:899}})

 await mongoose.connection.close();