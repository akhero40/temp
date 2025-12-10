const http=require('http')
const fs=require('fs')
const server=http.createServer((req,res)=>{
    if (req.url === "/") {
    const fil = fs.readFileSync('./ass1.html');
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(fil);
} else if (req.url === "/style.css") {
    const css = fs.readFileSync('./style.css');
    res.writeHead(200, {'Content-Type': 'text/css'});
    res.end(css);
}

    
})
server.listen(3000,()=>{
    console.log("running on port 3000");
})