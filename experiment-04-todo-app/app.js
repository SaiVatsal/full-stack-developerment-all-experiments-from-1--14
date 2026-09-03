/**
 * To-Do Manager — Experiment 4
 * Demonstrates: DOM Manipulation, Fetch API, Local Storage
 */

// ============================================
// STATE
// ============================================
let tasks = [];          // All tasks (API + user)
let userTasks = [];      // User-created tasks (saved to localStorage)
let currentFilter = 'all';
let nextId = 1000;       // Starting ID for user-created tasks

// ============================================
// DOM ELEMENTS — querySelector()
// ============================================
const taskInput = document.querySelector('#taskInput');
const addTaskBtn = document.querySelector('#addTaskBtn');
const inputError = document.querySelector('#inputError');
const taskList = document.querySelector('#taskList');
const totalCount = document.querySelector('#totalCount');
const completedCount = document.querySelector('#completedCount');
const pendingCount = document.querySelector('#pendingCount');
const filterBtns = document.querySelectorAll('.filter-btn');
const apiStatus = document.querySelector('#apiStatus');
const emptyMessage = document.querySelector('#emptyMessage');

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    fetchTasksFromAPI();
    setupEventListeners();
});

// ============================================
// A. FETCH API — Fetch sample tasks from JSONPlaceholder
// ============================================
async function fetchTasksFromAPI() {
    apiStatus.classList.remove('hidden', 'error', 'success');
    apiStatus.innerHTML = '<span class="loader"></span> Loading tasks from API...';

    try {
        // FETCH API: GET request to JSONPlaceholder
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');

        // response.json() — Parse JSON response
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const apiTasks = await response.json();

        // Map API tasks to our format
        const formattedTasks = apiTasks.map(task => ({
            id: task.id,
            text: task.title,
            completed: task.completed,
            source: 'api'
        }));

        // Merge API tasks with user tasks
        tasks = [...formattedTasks, ...userTasks];

        apiStatus.innerHTML = `&#10003; Loaded ${formattedTasks.length} tasks from API`;
        apiStatus.classList.add('success');

        setTimeout(() => {
            apiStatus.classList.add('hidden');
        }, 2000);

    } catch (error) {
        console.error('API Fetch Error:', error);
        apiStatus.innerHTML = `&#10007; Failed to load from API: ${error.message}`;
        apiStatus.classList.add('error');

        // Still show user tasks even if API fails
        tasks = [...userTasks];
    }

    renderTasks();
    updateStats();
}

// ============================================
// B. ADD TASK — User creates a new task
// ============================================
function addTask() {
    const text = taskInput.value.trim();

    // Handle empty task
    if (!text) {
        inputError.style.display = 'block';
        taskInput.focus();
        setTimeout(() => { inputError.style.display = 'none'; }, 2000);
        return;
    }

    inputError.style.display = 'none';

    const newTask = {
        id: nextId++,
        text: text,
        completed: false,
        source: 'user'
    };

    tasks.push(newTask);
    userTasks.push(newTask);

    // LOCAL STORAGE: Save user tasks
    saveToLocalStorage();

    taskInput.value = '';
    taskInput.focus();

    renderTasks();
    updateStats();
}

// ============================================
// C. COMPLETE TASK — Toggle completed/pending
// ============================================
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;

        // Update in userTasks if it's a user task
        const userTask = userTasks.find(t => t.id === id);
        if (userTask) {
            userTask.completed = task.completed;
            saveToLocalStorage();
        }

        renderTasks();
        updateStats();
    }
}

// ============================================
// D. DELETE TASK
// ============================================
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    userTasks = userTasks.filter(t => t.id !== id);
    saveToLocalStorage();
    renderTasks();
    updateStats();
}

// ============================================
// E. FILTER — All / Completed / Pending
// ============================================
function filterTasks(filter) {
    currentFilter = filter;

    // Update active button — classList
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });

    renderTasks();
}

// ============================================
// F. LOCAL STORAGE — Persist user tasks
// ============================================
function saveToLocalStorage() {
    try {
        // localStorage.setItem() with JSON.stringify()
        localStorage.setItem('todoUserTasks', JSON.stringify(userTasks));
        localStorage.setItem('todoNextId', JSON.stringify(nextId));
    } catch (error) {
        console.error('LocalStorage save error:', error);
    }
}

function loadFromLocalStorage() {
    try {
        // localStorage.getItem() with JSON.parse()
        const savedTasks = localStorage.getItem('todoUserTasks');
        const savedNextId = localStorage.getItem('todoNextId');

        if (savedTasks) {
            userTasks = JSON.parse(savedTasks);
        }
        if (savedNextId) {
            nextId = JSON.parse(savedNextId);
        }
    } catch (error) {
        console.error('LocalStorage load error:', error);
        userTasks = [];
    }
}

// ============================================
// G. DOM MANIPULATION — Render tasks dynamically
// ============================================
function renderTasks() {
    // Clear existing content
    taskList.innerHTML = '';

    // Apply filter
    let filtered = tasks;
    if (currentFilter === 'completed') {
        filtered = tasks.filter(t => t.completed);
    } else if (currentFilter === 'pending') {
        filtered = tasks.filter(t => !t.completed);
    }

    // Show empty message if no tasks
    if (filtered.length === 0) {
        emptyMessage.style.display = 'block';
    } else {
        emptyMessage.style.display = 'none';
    }

    // DOM: Create each task element dynamically
    filtered.forEach(task => {
        // document.createElement()
        const taskItem = document.createElement('div');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;

        // Checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        // addEventListener()
        checkbox.addEventListener('change', () => toggleTask(task.id));

        // Task text
        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.textContent = task.text;

        // Source badge
        const sourceBadge = document.createElement('span');
        sourceBadge.className = `task-source ${task.source}`;
        sourceBadge.textContent = task.source === 'api' ? 'API' : 'User';

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-delete';
        deleteBtn.innerHTML = '&#10005;';
        deleteBtn.title = 'Delete task';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        // appendChild()
        taskItem.appendChild(checkbox);
        taskItem.appendChild(taskText);
        taskItem.appendChild(sourceBadge);
        taskItem.appendChild(deleteBtn);

        // Append to task list
        taskList.appendChild(taskItem);
    });
}

// ============================================
// UPDATE STATS
// ============================================
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;
}

// ============================================
// EVENT LISTENERS — addEventListener()
// ============================================
function setupEventListeners() {
    // Add task button
    addTaskBtn.addEventListener('click', addTask);

    // Enter key to add task
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterTasks(btn.dataset.filter);
        });
    });
}
