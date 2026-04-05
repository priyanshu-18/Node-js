const fs = require("fs");
const path = require("path");

const todo_File = path.join(__dirname,"/todos.json");

function readTodo(){
    const read = fs.readFileSync(todo_File,"utf-8");
    return JSON.parse(read);
}

function writeTodo(todo){
    fs.writeFileSync(todo_File,JSON.stringify(todo));
}

function addTodo(task){
    const read = readTodo();
    
    const newTodo ={
        id: new Date().toString(),
        task: task,
        done : false

    }
    read.push(newTodo);
    writeTodo(read);
    console.log("TODO Added" ,task);
}


function listTodo(){
    const read = readTodo();
    let status;
    for(let i=0;i<read.length;i++){
        let todo = read[i];
        if(todo.done){
            status = true;
        }else{ status = false;}

        console.log((i+1)+". "+todo.task+" "+"[ "+status+" ]");
    }
}

function markDone(){
    const read = readTodo();

    for(let i=0;i<read.length;i++){
        if(read[i].id===id){
            read[i]= true;
        }
    }

    writeTodo(read);
    console.log("todo mark  as done");

}

function deleteTodo(todo){
    const read = readTodo();
  for(let i=0;i<read.length;i++){
        if(read[i].id===id){
           read.slice(i,1);
        }
    }
    writeTodo(read);
    console.log("todo delete");
};