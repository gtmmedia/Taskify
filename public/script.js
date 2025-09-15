// API Configuration (trimmed to spec: base at root)
const API_BASE_URL = '';

// State Management
let tasks = [];
let currentTaskId = null;

// DOM Elements
const authSection = document.getElementById('authSection');
const dashboardSection = document.getElementById('dashboardSection');
const navActions = document.getElementById('navActions');
const logoutBtn = document.getElementById('logoutBtn');

// Auth Elements
const loginForm = document.getElementById('loginFormElement');
const registerForm = document.getElementById('registerFormElement');
const tabBtns = document.querySelectorAll('.tab-btn');
const authForms = document.querySelectorAll('.auth-form');

// Dashboard Elements
const addTaskBtn = document.getElementById('addTaskBtn');
const tasksList = document.getElementById('tasksList');
const categoryFilter = document.getElementById('categoryFilter');
const statusFilter = document.getElementById('statusFilter');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');

// Modal Elements
const taskModal = document.getElementById('taskModal');
const modalTitle = document.getElementById('modalTitle');
const modalClose = document.getElementById('modalClose');
const cancelTaskBtn = document.getElementById('cancelTaskBtn');
const taskForm = document.getElementById('taskForm');
const taskIdInput = document.getElementById('taskId');
const taskTitleInput = document.getElementById('taskTitle');
const taskDescriptionInput = document.getElementById('taskDescription');
const taskCategoryInput = document.getElementById('taskCategory');

// Loading and Toast Elements
const loading = document.getElementById('loading');
const toastContainer = document.getElementById('toastContainer');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
        loadDashboard();
    } else {
        showAuthSection();
    }

    // Setup event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Auth tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchAuthTab(btn.dataset.tab));
    });

    // Auth forms
    loginForm.addEventListener('submit', handleLogin);
    registerForm.addEventListener('submit', handleRegister);

    // Logout
    logoutBtn.addEventListener('click', handleLogout);

    // Dashboard
    addTaskBtn.addEventListener('click', () => openTaskModal());
    categoryFilter.addEventListener('change', filterTasks);
    statusFilter.addEventListener('change', filterTasks);
    clearFiltersBtn.addEventListener('click', clearFilters);

    // Modal
    modalClose.addEventListener('click', closeTaskModal);
    cancelTaskBtn.addEventListener('click', closeTaskModal);
    taskForm.addEventListener('submit', handleTaskSubmit);

    // Close modal on outside click
    taskModal.addEventListener('click', (e) => {
        if (e.target === taskModal) {
            closeTaskModal();
        }
    });
}

// Authentication Functions
function switchAuthTab(tab) {
    tabBtns.forEach(btn => btn.classList.remove('active'));
    authForms.forEach(form => form.classList.remove('active'));
    
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    document.getElementById(`${tab}Form`).classList.add('active');
}

async function handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
        showLoading(true);
        const response = await fetch(`/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok && result.token) {
            localStorage.setItem('token', result.token);
            showToast('Login successful!', 'success');
            loadDashboard();
        } else {
            showToast(result.message || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showToast('Network error. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
        showLoading(true);
        const response = await fetch(`/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok && result.token) {
            localStorage.setItem('token', result.token);
            showToast('Registration successful!', 'success');
            loadDashboard();
        } else {
            showToast(result.message || 'Registration failed', 'error');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showToast('Network error. Please try again.', 'error');
    } finally {
        showLoading(false);
    }
}

function handleLogout() {
    localStorage.removeItem('token');
    tasks = [];
    showAuthSection();
    showToast('Logged out successfully', 'info');
}

// UI Functions
function showAuthSection() {
    authSection.style.display = 'block';
    dashboardSection.style.display = 'none';
    navActions.style.display = 'none';
}

function showDashboardSection() {
    authSection.style.display = 'none';
    dashboardSection.style.display = 'block';
    navActions.style.display = 'flex';
}

async function loadDashboard() {
    showDashboardSection();
    await loadTasks();
}

// Task Functions
async function loadTasks() {
    try {
        showLoading(true);
        const token = localStorage.getItem('token');
        const response = await fetch(`/tasks`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (response.ok) {
            tasks = await response.json();
            renderTasks();
        } else {
            showToast('Failed to load tasks', 'error');
        }
    } catch (error) {
        console.error('Load tasks error:', error);
        showToast('Network error while loading tasks', 'error');
    } finally {
        showLoading(false);
    }
}

function renderTasks() {
    if (tasks.length === 0) {
        tasksList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-tasks"></i>
                <h3>No tasks yet</h3>
                <p>Click "Add Task" to create your first task!</p>
            </div>
        `;
        return;
    }

    tasksList.innerHTML = tasks.map(task => `
        <div class="task-item ${task.isDone ? 'completed' : ''}" data-task-id="${task.id}">
            <div class="task-header">
                <div>
                    <h3 class="task-title">${escapeHtml(task.title)}</h3>
                    <span class="task-category">${task.category}</span>
                </div>
            </div>
            ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
            <div class="task-actions">
                <div class="task-checkbox">
                    <input type="checkbox" id="task-${task.id}" ${task.isDone ? 'checked' : ''} 
                           onchange="toggleTask('${task.id}')">
                    <label for="task-${task.id}">${task.isDone ? 'Completed' : 'Mark as done'}</label>
                </div>
                <button class="btn btn-sm btn-outline" onclick="editTask('${task.id}')">
                    <i class="fas fa-edit"></i>
                    Edit
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteTask('${task.id}')">
                    <i class="fas fa-trash"></i>
                    Delete
                </button>
            </div>
        </div>
    `).join('');
}

// Task CRUD Operations
async function createTask(taskData) {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(taskData),
        });

        const result = await response.json();

        if (response.ok) {
            tasks.unshift(result);
            renderTasks();
            showToast('Task created successfully!', 'success');
            closeTaskModal();
        } else {
            showToast(result.message || 'Failed to create task', 'error');
        }
    } catch (error) {
        console.error('Create task error:', error);
        showToast('Network error while creating task', 'error');
    }
}

async function updateTask(taskId, taskData) {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/tasks/${taskId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(taskData),
        });

        const result = await response.json();

        if (response.ok) {
            const index = tasks.findIndex(task => task.id === taskId);
            if (index !== -1) {
                tasks[index] = result;
                renderTasks();
                showToast('Task updated successfully!', 'success');
                closeTaskModal();
            }
        } else {
            showToast(result.message || 'Failed to update task', 'error');
        }
    } catch (error) {
        console.error('Update task error:', error);
        showToast('Network error while updating task', 'error');
    }
}

async function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/tasks/${taskId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        const result = await response.json();

        if (response.ok) {
            tasks = tasks.filter(task => task.id !== taskId);
            renderTasks();
            showToast('Task deleted successfully!', 'success');
        } else {
            showToast(result.message || 'Failed to delete task', 'error');
        }
    } catch (error) {
        console.error('Delete task error:', error);
        showToast('Network error while deleting task', 'error');
    }
}

async function toggleTask(taskId) {
    try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/tasks/${taskId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ isDone: !tasks.find(t => t.id === taskId)?.isDone })
        });

        const result = await response.json();

        if (response.ok) {
            const index = tasks.findIndex(task => task.id === taskId);
            if (index !== -1) {
                tasks[index] = result;
                renderTasks();
            }
        } else {
            showToast(result.message || 'Failed to update task status', 'error');
        }
    } catch (error) {
        console.error('Toggle task error:', error);
        showToast('Network error while updating task status', 'error');
    }
}

// Modal Functions
function openTaskModal(taskId = null) {
    currentTaskId = taskId;
    
    if (taskId) {
        const task = tasks.find(t => t._id === taskId);
        if (task) {
            modalTitle.textContent = 'Edit Task';
            taskIdInput.value = task._id;
            taskTitleInput.value = task.title;
            taskDescriptionInput.value = task.description || '';
            taskCategoryInput.value = task.category;
        }
    } else {
        modalTitle.textContent = 'Add New Task';
        taskForm.reset();
        taskIdInput.value = '';
    }
    
    taskModal.classList.add('active');
}

function closeTaskModal() {
    taskModal.classList.remove('active');
    taskForm.reset();
    currentTaskId = null;
}

function handleTaskSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const taskData = {
        title: formData.get('title'),
        description: formData.get('description'),
        category: formData.get('category')
    };

    if (currentTaskId) {
        updateTask(currentTaskId, taskData);
    } else {
        createTask(taskData);
    }
}

function editTask(taskId) {
    openTaskModal(taskId);
}

// Filter Functions
function filterTasks() {
    const category = categoryFilter.value;
    const status = statusFilter.value;
    
    let filteredTasks = [...tasks];
    
    if (category) {
        filteredTasks = filteredTasks.filter(task => task.category === category);
    }
    
    if (status !== '') {
        const isDone = status === 'true';
        filteredTasks = filteredTasks.filter(task => task.isDone === isDone);
    }
    
    // Temporarily replace tasks array for rendering
    const originalTasks = tasks;
    tasks = filteredTasks;
    renderTasks();
    tasks = originalTasks;
}

function clearFilters() {
    categoryFilter.value = '';
    statusFilter.value = '';
    renderTasks();
}

// Utility Functions
function showLoading(show) {
    if (show) {
        loading.classList.add('active');
    } else {
        loading.classList.remove('active');
    }
}

function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    toastContainer.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Remove toast after 5 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toastContainer.removeChild(toast), 300);
    }, 5000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Make functions globally available for onclick handlers
window.toggleTask = toggleTask;
window.deleteTask = deleteTask;
window.editTask = editTask;
