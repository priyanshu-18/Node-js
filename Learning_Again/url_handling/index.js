const fs = require("fs");

const http = require("http");

const url = require("url");

const myServer = http.createServer((req,res)=>{
    const log = `Date: ${new Date().toString()} \n url: ${req.url}`;
    fs.appendFile("./log.txt",);
    res.end("hello");
});

myServer.listen(8000,()=>{});