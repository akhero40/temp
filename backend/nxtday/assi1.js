const fs = require('fs');
// File System module ko import karna
function currentTime(){
    const now = new Date();
    // Javascript ka ek statement hai jo current data and time ko capture karta hai
    const year = now.getFullYear();
    const month = String(now.getMonth()).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function logTimestamp(){
    const timestamp = currentTime();
    const logMessage = `Log entry at ${timestamp}\n`;
        fs.appendFile('./activity.log', logMessage, (err) => {
            if(err) console.log(err);
            else console.log(logMessage);
        });
        // Append File kaam karta hai ke , ek to agar file nahi hai to file to create karta hai and second agar hai to append bhi karta hai
}

logTimestamp();
// sidha current time and year print karta hai agar nahi use kiye to after 10 seconds print ho ga
setInterval(logTimestamp, 100);


// Folder mein jane ke liye
// cd '.\01-JULY LAB\'
// Then run karne ke liye
// node question1.js