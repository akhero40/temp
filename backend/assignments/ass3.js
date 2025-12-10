const express = require('express');
const app=express();

app.get('/api/user',(req,res)=>{
    res.json({
        name: "John Doe",
        age:30,
        profession:"Developer"
    });
});

app.use((req,res)=>{
    res.status(404).send('404-Page Not found');
});

app.listen(3000,()=>{
  console.log("server is running on port 3000");
})