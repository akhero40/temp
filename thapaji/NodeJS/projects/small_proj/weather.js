import readline from 'readline';
import http from 'http';
const rel=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const url="http://api.weatherapi.com/v1/current.json?key=8ae356c10d4d466398b183335251607&q=London&aqi=no"
const getWeather=()=>{
    http.get(url,(res)=>{
        let data=""
        res.on('data',(chunk)=>{
            data+=chunk;

        })
        res.on("end",()=>{
            let real=JSON.parse(data).current;
            console.log(real["humidity"]);
        })
    })
}
getWeather();