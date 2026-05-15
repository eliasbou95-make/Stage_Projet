//crée un fichier lorsque j'execute la commande Node .\main add text

import fs from "fs";
import * as action from "./todos_action.js";
import * as files from "./todos_file.js";
import {todos} from "./todos_array.js";

//////////// classe data Json /////////
function command_process() {
    var commande = process.argv[2];
    var file = process.argv[3];
    for (var i = 0; i < process.argv.length; i++) {
        if (process.argv[i] === "add") {
            files.load_todos(process.argv[i+1]);
            action.add_todos(process.argv[i+2], process.argv[i+3], process.argv[i+4]);
            files.save_todos(process.argv[i+1]);
        } else if (commande === "del") {
        files.load_todos(file);
        action.del_todos(file,process.argv[4]);
    }
    }

    if (commande === "list") {
        files.load_todos(file);
        action.list_todos(file);
    }

}


command_process()













