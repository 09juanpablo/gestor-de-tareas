const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const prioritySelect = document.getElementById("prioritySelect");
const tagInput = document.getElementById("tagInput");
const filterBtns = document.querySelectorAll(".filter-btn");
const completeAllBtn = document.getElementById("completeAllBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Función para guardar tareas
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Función para renderizar tareas
function renderTasks(filter = "all") {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        if (filter === "completed" && !task.completed) return;
        if (filter === "pending" && task.completed) return;

        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        const infoDiv = document.createElement("div");
        infoDiv.className = "info";
        infoDiv.innerHTML = `${task.text} <span>[${task.priority}]</span> <span>${task.tag ? '#' + task.tag : ''}</span>`;

        li.appendChild(infoDiv);

        // Editar tarea
        li.addEventListener("dblclick", () => {
            const newText = prompt("Editar tarea:", task.text);
            if (newText !== null && newText.trim() !== "") {
                task.text = newText.trim();
                saveTasks();
                renderTasks(filter);
            }
        });

        // Click para marcar completada
        li.addEventListener("click", (e) => {
            if (e.target.tagName !== "BUTTON") {
                task.completed = !task.completed;
                saveTasks();
                renderTasks(filter);
            }
        });

        // Botón eliminar
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Eliminar";
        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks(filter);
        });
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

// Agregar tarea
addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (text === "") return;

    const newTask = {
        text,
        priority: prioritySelect.value,
        tag: tagInput.value.trim(),
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = "";
    tagInput.value = "";
});

// Permitir Enter para agregar
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTaskBtn.click();
});

// Filtrar tareas
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        renderTasks(btn.dataset.filter);
    });
});

// Marcar todas completadas
completeAllBtn.addEventListener("click", () => {
    tasks.forEach(task => task.completed = true);
    saveTasks();
    renderTasks();
});

// Eliminar todas
deleteAllBtn.addEventListener("click", () => {
    if (confirm("¿Deseas eliminar todas las tareas?")) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
});

// Inicializar
renderTasks();
