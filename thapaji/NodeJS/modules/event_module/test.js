const EventEmitter=require("events");
    const emitter=new EventEmitter();
    const count={
        log:1,
        "pur":1,
        "upd":1,
    };
    emitter.on("login",(arg,count)=>{console.log(`hello ${arg}`);
count.log++;
})
   emitter.on("purchase",(arg,arg2,count)=>{console.log(`hello ${arg} you buyied ${arg2}`);
count.pur++;
})
   emitter.on("update",(arg,arg2,count)=>{console.log(`hello ${arg} ypu updated ${arg2}`);
count.upd++;
})
   emitter.on("summary",(count)=>{console.log(count);

})
    emitter.emit("login","anurag",count);
    emitter.emit("purchase","anuradha","laptop",count)
    emitter.emit("update","anu","picture",count);
   
     emitter.emit("login","raghav",count);
      emitter.emit("login","raghu",count);
      emitter.emit("update","anup","dp",count);
      emitter.emit("summary",count);


