/*
export function inquirer_start(file_name: string){
    var start =
}
*/
export function Get_current_date() {
    let today = new Date().toLocaleDateString();
    return today;
}
export function add_todos(todos, newTodo) {
    todos.push(newTodo);
}
export function del_todos(todos, id) {
    var i = 0;
    while (i < todos.length) {
        var x = id;
        if (todos[i]?.id == x) {
            todos.splice(i, 1);
        }
        else {
            ++i;
        }
    }
}
export function list_todos(todos) {
    for (var i = 0; i < todos.length; i++) {
        console.log(` ${todos[i]?.id} -${todos[i]?.title} - ${todos[i]?.date} `);
    }
}
console.log("aaaaaaaa");
//# sourceMappingURL=todos_action.js.map