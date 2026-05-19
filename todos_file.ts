import fs from "fs";
import { Todo } from "./types.js";
import { input } from "@inquirer/prompts";
import { select } from '@inquirer/prompts';
 
export function load_todos(file_name: string): Todo[]{
    var objects = fs.readFileSync(file_name, "utf-8");
    var parse_object = JSON.parse(objects);
    return parse_object
}

export function save_todos(todos: Todo[], file_name: string) {
    var todo_str = JSON.stringify(todos);
    fs.writeFileSync(file_name, todo_str);
}