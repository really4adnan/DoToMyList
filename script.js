// retrieve todo from local storage or initialize an empty array

let todo = JSON.parse(localStorage.getItem("todo")) || [];
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const todoCount = document.getElementById("todoCount");
const addButton = document.querySelector(".btn");
const deleteButton = document.getElementById("deleteButton");

// initialize
document.addEventListener("DOMContentLoaded", function () {
    addButton.addEventListener("click", addTask);
    todoInput.addEventListener('keydown', function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            addTask();
        }
    });
    deleteButton.addEventListener("click", deleteAllTasks);
    displayTasks();
});

function addTask() {
   const newTask = todoInput.value.trim();
   if (newTask !== "") {
    todo.push({
        text: newTask, disabled: false,
    });
    saveToLocalStorage();
    todoInput.value = "";
    displayTasks();
   }
}

function toggleTask(index) {
    todo[index].disabled = !todo[index].disabled;

    saveToLocalStorage();
    displayTasks();
}

function editTask(index) {
    const updatedTask = prompt("Edit your task:", todo[index].text);

    if (updatedTask !== null && updatedTask.trim() !== "") {
        todo[index].text = updatedTask.trim();

        saveToLocalStorage();
        displayTasks();
    }
}

function deleteAllTasks() {
    todo = [];

    saveToLocalStorage();
    displayTasks();
}

function displayTasks() {
   
function displayTasks() {
    todoList.innerHTML = "";

    if (todo.length === 0) {
        todoList.innerHTML = "<li>It looks like you're free! Wanna add a task?</li>";
    } else {
        todo.forEach((item, index) => {
            const p = document.createElement("p");

            p.innerHTML = `
                <div class="todo-container">
                    <input type="checkbox" class="checkbox"
                    id="input-${index}"
                    ${item.disabled ? "checked" : ""}>

                    <p id="todo-${index}"
                    class="${item.disabled ? "disabled" : ""}"
                    onclick="editTask(${index})">${item.text}</p>
                </div>
            `;

            p.querySelector(".checkbox").addEventListener("change", () => {
                toggleTask(index);
            });

            todoList.appendChild(p);
        });
    }

    todoCount.textContent = todo.length;
}

}

function saveToLocalStorage() {
    localStorage.setItem("todo", JSON.stringify(todo))
}