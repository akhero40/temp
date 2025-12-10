const url="https://potterapi-fedeperin.vercel.app/en/spells";
// const ak= async()=>{
//     console.log("getting")
//     let response=await fetch(url)
// console.log(response);
// let data=await response.json()//promise in which it changes from json to js object
// console.log(data[2].use)
// }
//ak();
// function ak(){
// fetch(url).then((res)=>{
// res.json();
// fetch(url).then((dat)=>{
// console.log(dat)
// })
// })

// }
// async function ak(){
//     let a=null;
//     await axios.get("https://potterapi-fedeperin.vercel.app/en/spells").then((res)=>{
        
//  a=res.data[0].use;
//     })
// console.log(a)
// }
// let a=[1,3,5,6,9]
// a.map((val,i)=>{
//     if(val%2!=0)
//     console.log(`${i} is ${val}`)
// else{
//     setTimeout(()=>{
//         console.log("this is great ",val)
//     },2000)
// }
// })
// let c=1;
// setInterval(()=>{
//     console.log(c++)
// },3000)
const filterkr=(arr)=>{
    return new Promise((resolve,reject)=>{
        let a=arr.filter((val)=>{
            if(val%2==0)
                return val;
        })
        if(a.length)
            resolve(a);
        else
            reject("no")
    })
}
filterkr([3,9,11,7,1,5]).then((res)=>{
    console.log(res);
}).catch((err)=>console.log("error",err))
