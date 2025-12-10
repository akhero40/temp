import { log } from 'console'
import {createReadStream, createWriteStream} from 'fs'
import path from "path"
const imputPath=path.join(import.meta.dirname,"input.txt")
const outPath=path.join(import.meta.dirname,"output.txt")
const readblepart=createReadStream(imputPath,{
    encoding:'utf-8',
    highWaterMark:16
})
const writable=createWriteStream(outPath)
// readblepart.pipe(writable), this line exactly does this all.
readblepart.on("data",(chunk)=>{
    console.log(Buffer.from(chunk));//creates the chunk to a buffer
    console.log("received:", chunk)
    writable.write(chunk)
    
})
readblepart.on("end",()=>{
    console.log("finished")
    writable.end()
})