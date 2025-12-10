//express is framework of nodejs which uses http module.
import express from 'express'
import {PORT} from './env.js';
const app=express();//making instance
app.get('/',(req,res)=>{
    res.setHeader('Content-Type', 'text/html');
res.status(200).send('<h1>hello world</h1>');
    
})
app.get('/about',(req,res)=>{
   return res.send(`<div>
    <h1>URL shortener</h1>
    <form id="shorten">
        <label for="url">Enter the URL: 
            <input type="text" name="url" id="url">
        </label>
        <br>
        
        <label for="shorte_url">Shortened Code for URL: 
            <input type="text" name="shorten_code" id="shorten_code">
        </label><br>
        <button type="submit">Shortened</button>
    </form>
    <h3>NEW URL:-</h3>
    <ul id="urls"></ul>
</div>`)
})

app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`);
})
//here we dont need to set header or content type, it automatically does this if we shar html page or anything