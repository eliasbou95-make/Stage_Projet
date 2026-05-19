import * as action from "./todos_action.js";
import * as files from "./todos_file.js";
import * as inquirer from '@inquirer/prompts';
async function main() {
    const todos = files.load_todos("todolist.json");
    const answer = await inquirer.select({
        message: "Que voulez‑vous faire ?",
        choices: [
            { name: "Lister", value: "lister" },
            { name: "Ajouter", value: "ajouter" },
            { name: "Supprimer", value: "supprimer" },
        ],
    });
    console.log("vous avez choisis de :", answer);
    if (answer === "lister") {
        action.list_todos(todos);
    }
    if (answer === "ajouter") {
        const asked_title = await inquirer.input({ message: "qu'elle titre voulez vous ? " });
        const asked_id = await inquirer.input({ message: "qu'elle string voulez vous ? " });
        const newTodo = {
            id: parseInt(asked_id),
            title: asked_title,
            date: action.Get_current_date()
        };
        action.add_todos(todos, newTodo);
        action.list_todos(todos);
    }
    if (answer === "supprimer") {
        const map = todos.map(function (todo) {
            return {
                name: todo.id + " - " + todo.title,
                value: todo.id
            };
        });
        const asked_delete = await inquirer.select({
            message: "que voulez vous supprimé ? ",
            choices: map
        });
        console.log("vous avez choisi de supprimer :", asked_delete);
        action.del_todos(todos, asked_delete);
        action.list_todos(todos);
    }
}
main();
//# sourceMappingURL=main.js.map