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
    { id: 1, title: "Mon titre", created_at: "bablaalb"}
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

function command_process(){
    for (var i= 0; i < process.argv.length; i++){
        if(process.argv[i] === "command_process") {
            load_todos(process.argv[i+1])
            add_todos(process.argv[i+2], process.argv[i+3], process.argv[i+4])
            save_todos(process.argv[i+1])

        }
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













