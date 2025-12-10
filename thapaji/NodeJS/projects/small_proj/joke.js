import https from 'https';
import chalk from 'chalk';
import readline from 'readline';
const rel=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const url=`https://official-joke-api.appspot.com/jokes/random`
const generator=()=>{
    https.get(url,(res)=>{
        let data=""
        res.on('data',(chunk)=>{//here remember the concept of event emitter like how for every event we have .on
            data=data+chunk;//the api sends the data in chunks and keep sending it for some time, therefore we keep tking tthe chunk data and putting them in a variable.
//'data' is a function that is why .on is used and this function is providing us with the chunks of data.
        })
        res.on('end',()=>{//'end is a function in which we mean the data whole is sent and now nothing is left to be sent , so after that we "parse" the received data.
            let joke=JSON.parse(data);
            console.log(joke.type);
            console.log(chalk.red(joke.setup))
            let v="";
            rel.question(chalk.blue(`do u need the punchline,press 1 then else 0? `),(ans)=>{
                v=ans;
                if(v=='1')
            console.log(chalk.blue(joke.punchline))
        else
            console.log(chalk.red(`never seen such a assHole`));
            rel.close();//this is used to close the readline interface after the question is answered.


            })
            
        
        })
        res.on('error',(err)=>{
            if(err){
                console.log(`${err.message}`);
            }
        })
    })
}
generator();                     