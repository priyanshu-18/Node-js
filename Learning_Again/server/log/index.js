const http = require("http");
const fs = require("fs");

const myServer = http.createServer((req,res)=>{
    fs.appendFile("./log.txt",`${Date.now()} : new req receved\n ${req.url} : url \n  `,(err,data)=>{ 
        if(req.url == "/") res.end("home Page");
        else if(req.url == "/about") res.end(" hi i am priyanshu");
        else{
            res.end("error 404");
        }
    });
});

myServer.listen(8000,()=> console.log("server stattrted"));