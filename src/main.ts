/* console.log("Welcome to Task Tracker!");
console.log("Version 1.0.0");
console.log("Application started");
console.log("Detecting changes...test");
console.log("Detecting changes...after innit - additional test");

let taskTitle: string = "Learn TypeScript";

console.log(taskTitle);

taskTitle = "42"; */

/* 
======================
Wednesday 2026-12-09
====================== 

tasks.push("Exercise");
tasks.pop()
console.log(tasks);
console.log(tasks.length);

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*
const removedTask = tasks.pop();

console.log(tasks);
console.log(removedTask); 

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*
tasks.unshift("Breakfast");
console.log(tasks);

tasks.shift();
console.log(tasks);

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* OPDRACHT 2
console.log(tasks.includes("Groceries"));
console.log(tasks.includes("Breakfast"));

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* OPDRACHT 3
const newTask: string = "Study";
if (tasks.includes(newTask)) {
    console.log("Task already exists!")
}
    
else {tasks.push(newTask)
    console.log(tasks) 
}
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* OPDRACHT 4
console.log("Voor de wijziging:");
console.log(tasks);
const TaskIndex: number = tasks.indexOf("Breakfast");

if (TaskIndex !== -1) {
    tasks.splice(TaskIndex, 1)
}
    
else {console.log("Task not found!")
}

console.log("Na de wijziging:");
console.log(tasks);

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* OPDRACHT 5
const searchTask: string = "Breakfast";

if (tasks.includes(searchTask)) {
    console.log("Taak bestaat")
} else {
    console.log("Taak bestaat niet")
}

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* OPDRACHT 6
const tasks: string[] = [
    "Study",
    "Groceries",
    "Sleep",
    "Cook",
    "Shop",
];

tasks.push("Eat");

console.log(`================================
          TASK TRACKER
================================`);
console.log ();
for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`);
}
console.log();
console.log(`-------------------------------- 
Total tasks: ${tasks.length}
================================`);

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* OPDRACHT 7
const tasks: string[] = [];

console.log(`================================
          TASK TRACKER
================================`);
console.log ();
if (tasks.length === 0) {
    console.log("No tasks available.");
}
else {
    for (let i = 0; i < tasks.length; i++) {
    console.log(`${i + 1}. ${tasks[i]}`);
    }
}
console.log();
console.log(`-------------------------------- 
Total tasks: ${tasks.length}
================================`)

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* OPDRACHT 8 - nog afmnaken



const tasks: string[] = [
    "Study",
    "Groceries",
    "Sleep",
    "Cook",
    "Shop",
];

tasks.push("Dance");

const newTask: string = "Study";
const backupTasks: string[] = [...tasks];
backupTasks.push("Learn Python");

if (tasks.includes(newTask)) {
    console.log(`"${newTask}" bestaat al, niet toegevoegd.`);
} else {
    tasks.push(newTask);
    console.log(`"${newTask}" toegevoegd.`);
}

console.log("Original tasks:");
console.log(tasks);
console.log("Total tasks:", tasks.length);
console.log()

console.log("Backup tasks:");
console.log(backupTasks);
console.log("Total tasks:", backupTasks.length);

const removeTask: string = "Sleep";
const index: number = tasks.indexOf(removeTask);

if (index !== -1) {
    tasks.splice(index, 1);
    console.log(`"${removeTask}" removed from org.tasklist.`);
} else {
    console.log(`"${removeTask}" not found org. tasklist.`);
}
console.log();
console.log("Tasks after deletion:", tasks);
console.log("Total original tasks:", tasks.length);
console.log("Total backup tasks:", backupTasks.length);

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* 
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* 
Thu 10th of December 2026

 */



// ========================================
// Data
// ========================================

const tasks: string[] = [];

// ========================================
// Functions
// ========================================

function taskExists(title: string): boolean {
    return tasks.includes(title);
}

function getTaskCount(): number {
    return tasks.length;
}

function addTask(title: string): void {
    const cleanTitle = title.trim();

    if (cleanTitle === "") {
        console.log("Task title cannot be empty!");
        return;
    }

    if (taskExists(cleanTitle)) {
        console.log("Task already exists!");
        return;
    }

    tasks.push(cleanTitle);
    console.log(`Task added: ${cleanTitle}`);
}

// ========================================
// Application
// ========================================

addTask("Learn React");
addTask("Learn React");
addTask("");
addTask("   ");
addTask("  Learn Python  ");
addTask("Learn Git")

const totalTasks = getTaskCount();
console.log(`Total tasks: ${totalTasks}`);