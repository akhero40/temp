// console.log("hell1")

// function hello(){
// console.log("hell3")
// }
// setTimeout(hello,2000)
// setTimeout(()=>{
//     console.log("anurga")
// },4000)
// console.log("hell2")

//CALLBACK
// function cal(a,b,op1){
//     op1(a,b);
// }
// function sum(a,b){
// return a+b;
// }
// function min(a,b){
// return a-b;
// }
// cal(5,2,sum)//here,sum is send and takes place of op1, so its a call back function
// cal(5,1,min)



//CALLBACK-HELL
function getData(d1,nextdata){
    setTimeout(() => {
        console.log(`getting data ${d1} `)
        console.log(d1);
        if(nextdata){
            nextdata();
        }
    },2000);

}
// getData(1,getData(2))//wrong of sending call function throws error,  

getData(1,()=>{
    getData(2,()=>getData(3))//now here again send a new calll back as getData(3) for extra consoles.bt we stopped.This os cll back hell,hard to understand

})



//PROMISE
// let anu=()=>{
    
//         return new Promise((resolve,reject)=>{
//             setTimeout(()=>{
//                  console.log("le,aa gye promise mei")
//         resolve("Promise ke andr resovle likhne ka matlab promis resoved")
//             },2000)
       
//     })
   
    
// }
// let pro=anu();
// pro.then((res)=>{
// console.log("ye dot then promise hone par hiee kam karega",res)//resolve wala msg "res" mei hai
   
    
// })
// pro.catch(()=>{
//     console.log("agr upr new promise wale mei resolve na hokr reject() call krte to ye dot catch kaam krega")
// })

//Chaining promise()

//  function async1(){
//     return new Promise((resolve,reject)=>{

//         setTimeout(()=>{
//             console.log("1 ...pehla data hai ")
//         resolve();
//         },2000)

//     })
//  }
//   function async2(){
//     return new Promise((resolve,reject)=>{

//         setTimeout(()=>{
//             console.log("2 ...dusra data hai ")
//         resolve();
//         },2000)

//     })
//  }
 
//  //see ,this is similar to call back hell.
//  async1().then(()=>{
//     console.log("1 done")
//     async2().then(()=>{
//         console.log("2 done")
//     })
//  })


// similar like hell back but it is promise chaining.
// function getData(d1){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("gettind data",d1)
//             resolve("success")

//         },2000)
//     })
// }
// getData(1).then((res)=>{
//     console.log("1 done")
//     getData(2).then((res)=>{
//         console.log("2 done")
//     })
// })

//ASYNC-AWAIT
//now we do same thing with async await,(async await can be use donly with the fuction which is returning a promise)

// function getData(d1){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("gettind data",d1)
//             resolve("success")

//         },2000)
//     })
// }
//INSTEAD OF using the function get data, we can use iffe.
// async function dataFind(){
//     await getData(1);
//     console.log("fetching 2...")
//     await getData(2);
// }
// dataFind();

//IIFE

// (async function (){
//     await getData(1);
//     console.log("fetching 2...")
//     await getData(2);
// })();



// function delayedMessage(mess,ms,canc){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if(canc){
//                 console.log("cancelled")
//             reject();}
//             else
//                 {
//                     console.log(mess)
//                     resolve();
//                 }
//         },ms)
//     })
// }
// delayedMessage("bhaak mc",2000,false).then(()=>{
//     console.log("resolve ho gya hai")
// })
// delayedMessage("bhaak mc",2000,true).catch(()=>{
//     console.log("resolve ho gya hai")
// })



// function fetchitem(item,delay){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("fetched: ",item)
//             resolve();
//         },delay)
//     })
// }
// fetchitem("User",1000).then(()=>{
//     fetchitem("posts",2000).then(()=>{
//         fetchitem("comments",1500).then(()=>{
//             console.log("completed all")
//         })
//     })
// })


// write your JS code here
function step69(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("step 1 ho gya")
            resolve();
        },5000)
    })
}
function step699(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("step 2 ho gya")
            resolve();
        },5000)
    })
}
function step6999(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("step 3 ho gya")
            resolve();
        },5000)
    })
}
async function ak(){
    await step69();
    await step699();
    await step6999();
}

ak();