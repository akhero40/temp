import { MongoClient } from "mongodb";
const client=new MongoClient("mongodb://localhost:27017")
await client.connect();
const db=client.db("anurag");
const userCollect=db.collection("users");
// userCollect.insertOne({
//     name:"singhji",
//     id:1101
// })
// userCollect.insertMany([{
//     name:"raghab",
//     id:8900
// },
// {
//     name:" vicky",
//     id:789
// }
// ])

// // to GET or read the data.

// const cursor=userCollect.find();
// // console.log(cursor)
// for await(const u of cursor){
//     console.log(u)
// }

//another way
const cursor=await userCollect.find().toArray()
//console.log(cursor)

//read specific
// const user=await userCollect.findOne({name:"singhji"})
// console.log(user)

// console.log(user._id.toHexString())

// //update
// await userCollect.updateMany({name:"raghab"},{$set:{name:"raghav"}})

// //delete
// const result=await userCollect.deleteOne({name:"singhji"})
// const result=await userCollect.deleteMany({name:"raghav"})
// console.log(result.deletedCount)
cursor.map(({_id,name,id},index)=>{
    if(index==1){
        console.log(id)
    }


})
client.close();