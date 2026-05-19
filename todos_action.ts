
import {Todo} from "./types.js";
import { input } from "@inquirer/prompts";
import { select } from '@inquirer/prompts';
/*
export function inquirer_start(file_name: string){
    var start = 
}
*/
export function Get_current_date(): string{
    let today= new Date().toLocaleDateString()
    return today ;
}


export function add_todos(todos: Todo[], newTodo: Todo) {
    todos.push(newTodo)
}

export function del_todos(todos: Todo[], id: number) {
    var i = 0
    while (i < todos.length) {
        var x=id 
        if (todos[i]?.id == x){
            todos.splice(i,1);
        } else {
            ++i;
        }
    }
}

export function list_todos(todos: Todo[]) {
    for (var i =0; i<todos.length; i++) {
        console.log(` ${todos[i]?.id} -${todos[i]?.title} - ${todos[i]?.date} `)
    }
}

console.log("aaaaaaaa")






