




const fs = require("fs");
const http = require("http");


const myServer = http.createServer((req,res)=>{
    if(req.method="GET" && req.url=="./about"){
        fs.readFile("./notes.json","utf-8",(err)=>{
            if(err) console.log(err); res.end();
            
            res.end(data);
            
        });
    }
    else if(req.method="POST" && req.url=="./about"){
        const newNote ={
            id: new Date().toString(),
            notes: "Hi Boss"
        }
        
        fs.readFile("./notes.json","utf-8",(err,data)=>{
            let notes=[];
            
            if(!err && data){
                notes = JSON.parse(data);
            }
            notes.push(newNote);
            
            fs.writeFile("./notes.json",notes,(err,data)=>{
                if(err) console.log(err); res.end();
                res.end("notes added");
            });
            
        });
    }
});
myServer.listen(8000,()=>console.log("server started"));