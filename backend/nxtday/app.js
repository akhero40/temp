const htt=require('http')
// function requestHandler(req,res){

// }
const serve=htt.createServer((req,res)=>{
   // console.log(req.headers);
   // res.write("hello fk");
   if(req.url=='/anu'){
    res.write("ANURAG SINGH")
   }
   if(req.url=='/rag'){
    res.write("holy sh11t");
   }
    res.end();
});
serve.listen(3000,()=>{
    console.log("server started bro")
})