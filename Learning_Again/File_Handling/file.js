const res = require("express/lib/response");
const fs = require("fs");


//-----------------------------------------

//writeFIle

// Sync

// fs.writeFileSync("./test.txt","hello world");

// Async

// fs.writeFile("./test.txt","hello world Async",(err) =>{
//     if(err) return err;
// });

// =------------------------------------

//readfileSync

// const result = fs.readFileSync("./contact.txt","utf-8");

// console.log(result);

// readfile

// fs.readFile("./contact.txt","utf-8",(err,data)=>{
//     if(err) console.log(err);
//     console.log(data);
// });

//appendFile

    // fs.appendFileSync("./contact.txt","\n hey there i am pp ");
//appendSync

// fs.appendFileSync("./contact.txt","\n hey there i am pp ");

//cp , cpSync

//fs.unlink("./path of file"); //used for delete

//  console.log(fs.statSync("./contact.txt"));


//  fs.mkdirSync("my-docs");