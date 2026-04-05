const fs = require("fs");
const os = require("os");

// Sync. Blocking
// fs.writeFile("./test.txt","hello world");

//Async Non-Blocking Req
// fs.writeFileSync("./test.txt","Hello world Aysnc",(err)=>{});



// console.log("1");
// // Blocking
// const result = fs.readFileSync("./contact.txt","utf-8");
// console.log(result);
// console.log("2");



// console.log("1");
// // Non-Blocking
// fs.readFile("./contact.txt","utf-8",(err,data)=>{ console.log(data);});
// console.log("2");
// console.log("3");
// console.log("4");


//default Thread Pool Size = 4
//Max ? - 8core cpu - 8 Threads pool worker

console.log(os.cpus().length);