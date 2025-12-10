import https from 'https'
import readline from 'readline';
import chalk from 'chalk';
const rel=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const url='https://v6.exchangerate-api.com/v6/acfd1e483f684a521cc14719/latest/USD';
const covertor=()=>{
    https.get(url,(res)=>{
        let data=""
        res.on('data',(chunk)=>{
            data=data+chunk;

        })
        res.on('end',()=>{
            let real2=JSON.parse(data);
            console.log(real2);
            let real=JSON.parse(data).conversion_rates;
            
            rel.question("currency in USD: ",(money)=>{
               

                rel.question("currency in which u want to change : ",(curr)=>{
                    const cur=real[curr.toUpperCase()];
                    console.log(money*cur);
                    rel.close();

                })

            })
        })
        res.on('error',()=>{
            if(err)
                console.log(err.message);

        })
    })
}
covertor();