const fs = require("fs");

fs.writeFile("./system_log.txt","server started sucsscrefull",(err,data)=>{
    if(err) console.log(err);
    console.log("File Created and Datat Written");
});

fs.appendFile("./system_log.txt","User Login Detected",(err)=>{
    if(err) console.log(err);
    console.log("Data Appended");
});


fs.readFile("./system_log.txt","utf-8",(err,data)=>{
    if(err) console.log(err);
    console.log("File Content");
    console.log(data);
});

fs.rename("./system_log.txt","server_log.txt");
console.log("File renamed to server_log.txt");




fs.unlink("server_log.txt");
console.log("File deleted successfully.");