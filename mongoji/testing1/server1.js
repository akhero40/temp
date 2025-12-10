import { MongoClient } from "mongodb";
try{
const client=await new MongoClient("mongodb://localhost:27017")
const db= await client.db("anurag")
const collect= await db.collection("users");
const cursor=await collect.find().toArray();

//console.log(cursor);
cursor.map((obj,i)=>{
    if(obj.name=="singhji"){
        console.log(obj,i)
    }
})
}
catch(err){
    console.log(err);
}

