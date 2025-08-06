// script.js
// Simple To-Do List JavaScript
// This script manages adding, completing, and clearing tasks

// Select DOM elements
const taskInput = document.querySelector('.taskInputBox');
const addBtn = document.querySelector('.taskAddBtn');
const taskDisplay = document.querySelector('.task-display');
const noTaskMsg = document.querySelector('.no-task-added');
const clearCompletedBtn = document.querySelector('.clear-completed-btn');
const completedCountContainer = document.querySelector('.completed-count-container p');

let tasks = [];


// Track current filter: 'all', 'active', 'completed'
let currentFilter = 'all';

// Render tasks to the DOM with filter
function renderTasks() {
    taskDisplay.innerHTML = '';
    let completedCount = 0;
    let filteredTasks = tasks;
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
    }
    if (filteredTasks.length === 0) {
        noTaskMsg.style.display = 'flex';
    } else {
        noTaskMsg.style.display = 'none';
        filteredTasks.forEach((task, idx) => {
            // Find the real index in tasks array
            const realIdx = tasks.indexOf(task);
            const taskRow = document.createElement('div');
            taskRow.className = 'task-data' + (task.completed ? ' completed-task' : '');

            // Checkbox
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'task-checkbox';
            checkbox.checked = task.completed;
            checkbox.addEventListener('change', () => {
                tasks[realIdx].completed = !tasks[realIdx].completed;
                renderTasks();
            });

            // Task text
            const taskText = document.createElement('span');
            taskText.textContent = task.text;
            if (task.completed) {
                taskText.style.textDecoration = 'line-through';
                completedCount++;
            }

            // Delete button
            const delBtn = document.createElement('button');
            delBtn.textContent = '🗑️';
            delBtn.style.border = 'none';
            delBtn.style.background = 'transparent';
            delBtn.style.cursor = 'pointer';
            delBtn.addEventListener('click', () => {
                tasks.splice(realIdx, 1);
                renderTasks();
            });

            // Append elements
            taskRow.appendChild(checkbox);
            taskRow.appendChild(taskText);
            taskRow.appendChild(delBtn);
            taskDisplay.appendChild(taskRow);
        });
    }
    // Update completed count
    if (completedCountContainer) {
        completedCountContainer.textContent = `Completed: ${tasks.filter(t => t.completed).length}`;
    }
}
// Filter tasks when clicking category
const taskCategories = document.getElementById('taskCategories');
if (taskCategories) {
    taskCategories.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            const text = e.target.textContent.trim().toLowerCase();
            if (text === 'all') currentFilter = 'all';
            else if (text === 'active') currentFilter = 'active';
            else if (text === 'completed') currentFilter = 'completed';
            renderTasks();
            // Optional: highlight selected
            Array.from(taskCategories.children).forEach(li => li.style.fontWeight = 'normal');
            e.target.style.fontWeight = 'bold';
        }
    });
}

// Add new task
addBtn.addEventListener('click', () => {
    const value = taskInput.value.trim();
    if (value) {
        tasks.push({ text: value, completed: false });
        taskInput.value = '';
        renderTasks();
    }
});

taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// Clear completed tasks
if (clearCompletedBtn) {
    clearCompletedBtn.addEventListener('click', () => {
        tasks = tasks.filter(task => !task.completed);
        renderTasks();
    });
}

// Initial render
renderTasks();
// Highlight the default category ('All') on page load
if (taskCategories) {
    Array.from(taskCategories.children).forEach(li => li.style.fontWeight = 'normal');
    const allLi = Array.from(taskCategories.children).find(li => li.textContent.trim().toLowerCase() === 'all');
    if (allLi) allLi.style.fontWeight = 'bold';
}
