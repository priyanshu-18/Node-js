const fs = require("fs");
const http = require("http");

const myServer = http.createServer((req,res)=>{
    fs.appendFile("./log.txt",`${new Date().toString()} \n ${req.url} \n ${req.method} \n`,(err)=>{
        if(err) console.log(err);
        res.end("done");
    });


});

 myServer.listen(8000,()=>{ console.log("Server stated on port 8000");});