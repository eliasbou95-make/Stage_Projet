//crée un fichier lorsque j'execute la commande Node .\main add text




import fs from "fs";

function add(text){
    var date = new Date()

    var dat_style = new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "full",
    timeStyle: "long",
  })

 

var a= dat_style.format(date)
  

    fs.appendFile('projet.txt', "\n" +"- "+ "[ ] " + text + " " + "le "+  a.slice(0, -9) , (err) => {
    if (err) throw err;
    console.log('Data appended to file!');
});
}



function list(file){
    const data = fs.readFileSync(file, "utf-8");
    const lines = data.split("\n");
    for(i = 0; i<lines.length ; i++) {
        console.log(`${i}. ${lines[i]}`)
    }
}

//////////// classe data Json /////////
var todos = [
    { id: "1", title: "Mon titre", created_at: "bablaalb"}
]

function add_todos(id_1,title_1,date_1){
    var a = todos.push({id:id_1, title:title_1, date:date_1});
}

function save_todos(file_name){
    var todo_str = JSON.stringify(todos);
    fs.writeFileSync(file_name, todo_str);
}

function load_todos(file_name){
    var objects = fs.readFileSync(file_name,"utf-8");
    var parse_object = JSON.parse(objects);
    todos = parse_object;
}

function del_todos(file_name,id){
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

function list_todos(file_name) {
    console.log(todos)
}


function command_process() {
    var commande = process.argv[2];
    var file = process.argv[3];
    for (var i = 0; i < process.argv.length; i++) {
        if (process.argv[i] === "command_process") {
            load_todos(process.argv[i+1]);
            add_todos(process.argv[i+2], process.argv[i+3], process.argv[i+4]);
            save_todos(process.argv[i+1]);
        } else if (commande === "del") {
        load_todos(file);
        del_todos(file,process.argv[4]);
    }
    }

    if (commande === "list") {
        load_todos(file);
        list_todos(file);
    }

    


}




for (var i = 0; i < process.argv.length; i++){
    if (process.argv[i] === "add") {
        add(process.argv[i+1])
    }
}
for (var i = 0; i < process.argv.length; i++){
    if (process.argv[i] === "list") {
        list(process.argv[i+1])
    }
}




command_process()













