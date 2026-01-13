// Get elements from html
let taskList = document.getElementById("task-list");
let input = document.getElementById("input");
let addBtn = document.getElementById("add-btn");

// Store tasks in array
let tasks = [];

addBtn.disabled = true;

// ADD button disable functionality
input.addEventListener("input", function () {
    if (input.value.trim() === "") {
        addBtn.disabled = true;
    } else {
        addBtn.disabled = false;
    }
});

// Add click event
addBtn.addEventListener("click", addTask);

// Add task
function addTask() {
    let text = input.value.trim();
    if (text === "") return;

    tasks.push({
        text: text,
        completed: false
    });

    input.value = "";
    addBtn.disabled = true;
    displayTasks();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

//  complete task
function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}

// Display tasks and counters
function displayTasks() {
    taskList.innerHTML = "";
    let completedCount = 0;

    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");
        li.innerText = tasks[i].text;

        let completeBtn = document.createElement("button");

        if (tasks[i].completed) {
            completeBtn.innerText = "Completed";
            completeBtn.style.backgroundColor = "darkgreen";
            completeBtn.style.color = "white";
            completedCount++;
        } else {
            completeBtn.innerText = "Complete";
            completeBtn.style.backgroundColor = "lightgreen";
        }

        completeBtn.onclick = function () {
            completeTask(i);
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.onclick = function () {
            deleteTask(i);
        };

        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    }

    document.getElementById("total").innerText =
        "Total = " + tasks.length;

    document.getElementById("completed").innerText =
        "Completed = " + completedCount;
}

displayTasks();
