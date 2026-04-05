const fs = require("fs");
const http = require("http");


const myServer = http.createServer((req,res)=>{
    fs.appendFile("./log.txt",` Date : ${new Date().toString()} \n url: ${req.url} \n method: ${req.method} \n`,(err)=>{if(err) {console.log(err);}});
    res.end("Log created");
});

myServer.listen(8000,()=>{console.log("my server is created")});