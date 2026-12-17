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

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* OPDRACHT 8 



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

 
/*
console.log ("===============getTaskCount===============");
const totalTasks = getTaskCount();
console.log(`Total tasks: ${totalTasks}`);
console.log();

console.log ("===============searchTasks===============");
console.log(searchTasks("learn"));
console.log(searchTasks("LEARN"));
console.log(searchTasks("css"));
console.log(searchTasks("something"));
console.log();

console.log ("===============Tasklist===============");
console.log(tasks);
console.log();

console.log ("===============getSortedTasks===============");
console.log("Original tasks:", tasks);
console.log("Sorted tasks:", getSortedTasks());
console.log("Original tasks after sorting:", tasks);
*/

// Create task overview (layout)
/*
displayTasks();
displayTasks(searchTasks("learn"));
displayTasks(getSortedTasks()); */

// Create backup list 
/* const backupTasks = createBackup();
backupTasks.push("Backup task");

console.log("Original tasks:", tasks);
console.log("Backup tasks:", backupTasks);


// 
clearTasks();
displayTasks();

addTask("Learn Studying");
displayTasks();

// ========================================
// Functions
// ========================================
//

// Does the task exist, true of false
function taskExists(title: string): boolean {
    return tasks.includes(title);
}

// This function will create a new array, so it doesn't change the task list.
// Query is in this case is to search for string. lowerQuery is the search term.
function searchTasks(query: string): string[] {
    const lowerQuery = query.toLowerCase();
// Filter looks al all tasks. task.toLowerCase puts everything in small letters and includes(lowerQuery) looks is the searchterm is a part of it.
    return tasks.filter((task) => task.toLowerCase().includes(lowerQuery));
}

// [...tasks] creates a new array with the same elements], sort() will sort the output (the new array - this is just output, not a new list), not influence the original array/task list.
function getSortedTasks(): string[] {
    return [...tasks].sort();
}

// Return the number of tasks that are in tasks and put them in getTaskCount
function getTaskCount(list: string[] = tasks): number {
    return list.length;
}

function addTask(title: string): void {
    const cleanTitle = title.trim();

    if (cleanTitle === "") {
        console.log("Task title cannot be empty!");
        return; // Stops function
    }

    if (taskExists(cleanTitle)) {
        console.log("Task already exists!");
        return; // Stops function
    }

    tasks.push(cleanTitle);
    console.log(`Task added: ${cleanTitle}`);
}
// Clear/remove all elements from tasks
function clearTasks(): void {
    tasks.splice(0, tasks.length);
    console.log("All tasks removed!");
}

function displayTasks(list: string[] = tasks): void {
    console.log("================================");
    console.log("          TASK TRACKER");
    console.log("================================");

    if (list.length === 0) {
        console.log("No tasks available.");
    } else {
        list.forEach((task, index) => {
            console.log(`${index + 1}. ${task}`);
        });
    }

    console.log("--------------------------------");
    console.log(`Total tasks: ${getTaskCount(list)}`);
    console.log("================================");
}

function createBackup(list: string[] = tasks): string[] {
    return [...list];
}

function getPriorityLabel(priority: Priority): string {
    return priorityLabels[priority];
}

-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* 
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*
-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-*-* 
Fri 11th of December 2026
*/

// ========================================
// Data
// ========================================
type Task = {
        id: string;
        title: string;
        description?: string;
        priority: number;
        isCompleted: boolean;
        estimatedMinutes: number;
        spentMinutes: number;
        createdAt: string;
};

type Priority = 1 | 2 | 3;


const tasks: Task[] = [];

const priorityLabels: Record<Priority, string> = {
    1: "Low",
    2: "Medium",
    3: "High",
};


// ========================================
// Functions
// ========================================
//
/*
// This function will create a new array, so it doesn't change the task list.
// Query is in this case is to search for string. lowerQuery is the search term.
function searchTasks(query: string): string[] {
    const lowerQuery = query.toLowerCase();
// Filter looks al all tasks. task.toLowerCase puts everything in small letters and includes(lowerQuery) looks is the searchterm is a part of it.
    return tasks.filter((task) => task.toLowerCase().includes(lowerQuery));
}

// [...tasks] creates a new array with the same elements], sort() will sort the output (the new array - this is just output, not a new list), not influence the original array/task list.
function getSortedTasks(): string[] {
    return [...tasks].sort();
}

// Return the number of tasks that are in tasks and put them in getTaskCount
function getTaskCount(list: string[] = tasks): number {
    return list.length;
}
*/

function addTask(
   // Create one complete Task object and store it in a constant
    title: string,
    priority: number,
    estimatedMinutes: number,
    description?: string
    ): Task | undefined {
        
        // Remove spaces at the start and end of the title
        const cleanTitle = title.trim();

        // Stop if the title is empty
        if (cleanTitle === "") {
            console.log("Task title cannot be empty!");
            return undefined;
        }
        
        if (priority !== 1 && priority !== 2 && priority !== 3) {
            console.log("Invalid priority: priority must be 1, 2 or 3.");
            return undefined;
        }

        if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
            console.log("Invalid estimated time: estimated time must be a greater number than 0.");
            return undefined;
        }

        const task: Task = {
        id: crypto.randomUUID(),
        title: cleanTitle,
        description: description,
        priority: priority,
        isCompleted: false,
        estimatedMinutes: estimatedMinutes,
        spentMinutes: 0,
        createdAt: new Date().toISOString(),
        };

        tasks.push(task);
        console.log(`Task added: ${task.title}`);
        return task;
    }
/*
// Clear/remove all elements from tasks
function clearTasks(): void {
    tasks.splice(0, tasks.length);
    console.log("All tasks removed!");
}

function displayTasks(list: string[] = tasks): void {
    console.log("================================");
    console.log("          TASK TRACKER");
    console.log("================================");

    if (list.length === 0) {
        console.log("No tasks available.");
    } else {
        list.forEach((task, index) => {
            console.log(`${index + 1}. ${task}`);
        });
    }

    console.log("--------------------------------");
    console.log(`Total tasks: ${getTaskCount(list)}`);
    console.log("================================");
}

function createBackup(list: string[] = tasks): string[] {
    return [...list];
}

function getPriorityLabel(priority: Priority): string {
    return priorityLabels[priority];
}
*/
// ========================================
// Application
// ========================================

addTask("Learn TypeScript", 3, 60, "Practice TypeScript fundamentals");
addTask("Practice CSS", 2, 45);
addTask("Learn Git", 1, 30);

addTask("", 2, 30);
addTask("   ", 2, 30);
addTask("Invalid priority", 5, 30);
addTask("Invalid time", 2, -10);
