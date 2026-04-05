

const fs = require("fs");
const path = require("path");

const todo_File = path.join(__dirname,"./todos.json");

function readTodo(){
    const data = fs.readFileSync(todo_File,"utf-8");
    return JSON.parse(data);
}

function writeTodo(todo){
    fs.writeFileSync(todo_File,JSON.stringify(todo));
}


function addTodo(task){
    const todos = readTodo();

    const newTodo = {
        id : Date.now(),
        task : task,
        done : false
    };

    todos.push(newTodo);
    writeTodo(todos);

    console.log("TODO Added" ,task);
}



function listTodo(){
    const read = readTodo();

    if(read.length === 0) {console.log("No Todo Found");  return;}

    for(let i =0; i<read.length;i++){
        let todo = read[i];
        let status;
        if(todo.done) status ="true";
        else{status = "false"};
        console.log((i+1)+". "+todo.task+" "+"[ " + status + " ]");
    }
}


function markDone(id){
    const read = readTodo();

    for(let i=0;i<read.length;i++){
        if(read[i].id===id){
            read[i]=true;
        }
    }

    writeTodo(read);
    console.log("todo mark as done");
}


function deleteTodo(){
    const read = readTodo();

    for(let i=0;i<read.length;i++){
        if(read[i].id === id){
            read.splice(i,1);
        }
    }

    writeTodo(read);
    console.log("todo deleted");
}




