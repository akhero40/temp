const EventEmitter=require('events');
const emitter=new EventEmitter();  
emitter.on("greet",(arg)=>{
    console.log(`hello dear ${arg.name}, you are ${arg.des}`)
})
emitter.emit("greet",{name: "abhi",des:"fucker"});