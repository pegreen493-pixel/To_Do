// Select DOM elements
const taskList = document.getElementById('taskList');
const addBtn = document.getElementById('add-btn');

// Load tasks from LocalStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem('winterTasks')) || [];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderTasks();
});

// Add Task function
addBtn.addEventListener('click', () => {
    const title = document.getElementById('taskTitle').value;
    const desc = document.getElementById('taskDesc').value;
    const priority = document.getElementById('taskPriority').value;
    const deadline = document.getElementById('taskDeadline').value;

    if (!title) {
        alert("Please enter a title.");
        return;
    }

    const newTask = {
        id: Date.now(),
        title,
        desc,
        priority,
        deadline,
        completed: false
    };

    tasks.push(newTask);
    saveAndRender();
    clearInputs();
});

function clearInputs() {
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDesc').value = '';
    document.getElementById('taskDeadline').value = '';
    document.getElementById('taskPriority').value = 'low';
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
}

function toggleComplete(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveAndRender();
    }
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    const newTitle = prompt("Edit Task Title:", task.title);
    
    if (newTitle !== null && newTitle.trim() !== "") {
        task.title = newTitle;
        const newDesc = prompt("Edit Description:", task.desc);
        if (newDesc !== null) task.desc = newDesc;
        saveAndRender();
    }
}

function saveAndRender() {
    localStorage.setItem('winterTasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = '';

    // Sort: extreme priority first, then moderate, then low
    const priorityOrder = { extreme: 1, moderate: 2, low: 3 };
    const sortedTasks = [...tasks].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

    sortedTasks.forEach(task => {
        const card = document.createElement('div');
        card.className = `task-card priority-${task.priority} ${task.completed ? 'completed' : ''}`;
        
        card.innerHTML = `
            <div class="task-header">
                <div>
                    <strong>${task.title}</strong><br>
                    <small>Due: ${task.deadline || 'Someday'}</small>
                </div>
                <span style="font-size: 0.7rem; font-weight: bold; opacity: 0.7;">
                    ${task.priority.toUpperCase()}
                </span>
            </div>
            <p style="font-size: 0.85rem; margin: 10px 0; color: #555;">${task.desc}</p>
            <div class="task-actions">
                <button class="btn-sm complete-btn" onclick="toggleComplete(${task.id})">
                    ${task.completed ? 'Undo' : 'Done'}
                </button>
                <button class="btn-sm edit-btn" onclick="editTask(${task.id})">Edit</button>
                <button class="btn-sm delete-btn" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        taskList.appendChild(card);
    });
}