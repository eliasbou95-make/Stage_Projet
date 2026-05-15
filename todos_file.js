import fs from "fs";
import {todos} from "./todos_array.js";

export function load_todos(file_name) {
    var objects = fs.readFileSync(file_name, "utf-8");
    var parse_object = JSON.parse(objects);
    todos.length = 0 ;
    todos.push(...parse_object) ;
}

export function save_todos(file_name) {
    var todo_str = JSON.stringify(todos);
    fs.writeFileSync(file_name, todo_str);
}