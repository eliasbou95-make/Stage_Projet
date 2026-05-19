import fs from "fs";
export function load_todos(file_name) {
    var objects = fs.readFileSync(file_name, "utf-8");
    var parse_object = JSON.parse(objects);
    return parse_object;
}
export function save_todos(todos, file_name) {
    var todo_str = JSON.stringify(todos);
    fs.writeFileSync(file_name, todo_str);
}
//# sourceMappingURL=todos_file.js.map