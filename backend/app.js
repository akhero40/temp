
const fs=require('fs');
const http=require('http');
const server=http.createServer((req,res)=>{
       //console.log(res);
       //res.write("at correct");
       //res.end();
       if(req.url=='/home')
       {
        //res.write("<h1>Home Page</h1>");
        const home=fs.readFileSync('./home.html','utf-8');
        res.write(home);
       }
   
       if(req.url=='/about')
        {
         //res.write("<h1>About Page</h1>");
         res.setHeader("Content-Type","text/plain")         
        const about=fs.readFileSync('./about.html','utf-8');
        res.write(about);
        }
});                 
server.listen(4000,()=>{
  console.log("server is running on port 3000");
})