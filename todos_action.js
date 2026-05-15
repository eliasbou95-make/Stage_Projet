
import fs from "fs";
import {todos} from "./todos_array.js";


var todos = [
    { id: "1", title: "Mon titre", created_at: "bablaalb"}
]

export function add_todos(id_1, title_1, date_1) {
    todos.push({ id: id_1, title: title_1, date: date_1 });
}


export function del_todos(file_name,id) {
    var list = fs.readFileSync(file_name, "utf-8")
        var parse_object = JSON.parse(list)
        var todos_2= []
        for (var i=0 ; i< parse_object.length ; i++){
            if(parse_object[i].id !== id) {
                todos_2.push(parse_object[i])
            }
        }
        todos = todos_2
        save_todos(file_name)
    }

export function list_todos(file_name) {
    const data = fs.readFileSync(file_name, "utf-8");
    const todos = JSON.parse(data);
    for (var i =0; i<todos.length; i++) {
        console.log(` ${todos[i].id} -${todos[i].title} - ${todos[i].created_at} `)
    }

 
}







