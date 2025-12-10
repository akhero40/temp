const http=require('http');
const fs=require("fs")
const server=http.createServer((req,res)=>{//here server is event emitter, so we can use .emit and .on etc.
if(req.url==="/")
{
    fs.readFile("./http.html",(err,data)=>{
       if(err){
        res.writeHead(500);
        res.end("error loading file");

       } 

       else{
        res.writeHead(200,"Content-Type","text/html")
        res.end(data)
       }
    })
}
else if(req.url=="/http.css"){
    fs.readFile("./http.css",(err,data)=>{
        if(err){
            res.writeHead(500);
            res.end("something went off");
        }
        else{
        res.writeHead(200,{'Content-Type':'text/css'})
        res.end(data);
        }
    })
}
else if(req.url==="/about"){
    res.setHeader("Content-Type","text/html")
    res.write("<h1>fucked we up all here</h1>");      
    res.end();
}
//res.end();//before using res.write we only wrote up the dta, nut with this we actually send that wriiten part to web server
});
server.listen(3000,()=>{
    console.log("listening on 300 port")
})
//use node --watch http.js,to use properties like nodemon.