// Get CSRF token for Django
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

const csrftoken = getCookie('csrftoken');

// API calls
async function fetchTasks() {
    const response = await fetch('/api/tasks/');
    return await response.json();
}

async function fetchCategories() {
    const response = await fetch('/api/categories/');
    return await response.json();
}

async function createTask(taskData) {
    const response = await fetch('/api/tasks/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrftoken
        },
        body: JSON.stringify(taskData)
    });
    return await response.json();
}

async function updateTask(id, taskData) {
    const response = await fetch(`/api/tasks/${id}/`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrftoken
        },
        body: JSON.stringify(taskData)
    });
    return await response.json();
}

async function deleteTask(id) {
    await fetch(`/api/tasks/${id}/`, {
        method: 'DELETE',
        headers: {
            'X-CSRFToken': csrftoken
        }
    });
}

// Render functions
function renderTasks(tasks, filter = 'all') {
    const tasksList = document.getElementById('tasks-list');
    
    let filteredTasks = tasks;
    if (filter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (filter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }
    
    tasksList.innerHTML = filteredTasks.map(task => `
        <div class="task-item ${task.completed ? 'completed' : ''}">
            <input type="checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id}, ${!task.completed})">
            <div class="task-content">
                <div class="task-title">${task.title}</div>
                <div class="task-meta">
                    <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                    ${task.category_name ? `<span>📁 ${task.category_name}</span>` : ''}
                    ${task.due_date ? `<span>📅 ${new Date(task.due_date).toLocaleDateString()}</span>` : ''}
                </div>
            </div>
            <div class="task-actions">
                <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
                <button class="delete-btn" onclick="removeTask(${task.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function renderCategories(categories) {
    const categoriesList = document.getElementById('categories-list');
    categoriesList.innerHTML = categories.map(cat => `
        <div class="category-item">
            <span class="category-color" style="background: ${cat.color}"></span>
            <span>${cat.name}</span>
        </div>
    `).join('');
    
    // Update category dropdown
    const categorySelect = document.getElementById('task-category');
    categorySelect.innerHTML = '<option value="">No Category</option>' + 
        categories.map(cat => `<option value="${cat.id}">${cat.name}</option>`).join('');
}

// Task operations
let currentTasks = [];
let currentFilter = 'all';

async function loadData() {
    currentTasks = await fetchTasks();
    const categories = await fetchCategories();
    renderTasks(currentTasks, currentFilter);
    renderCategories(categories);
}

async function toggleTask(id, completed) {
    await updateTask(id, { completed });
    await loadData();
}

async function removeTask(id) {
    if (confirm('Delete this task?')) {
        await deleteTask(id);
        await loadData();
    }
}

function editTask(id) {
    const task = currentTasks.find(t => t.id === id);
    document.getElementById('modal-title').textContent = 'Edit Task';
    document.getElementById('task-id').value = task.id;
    document.getElementById('task-title').value = task.title;
    document.getElementById('task-description').value = task.description || '';
    document.getElementById('task-priority').value = task.priority;
    document.getElementById('task-category').value = task.category || '';
    document.getElementById('task-due-date').value = task.due_date ? 
        new Date(task.due_date).toISOString().slice(0, 16) : '';
    document.getElementById('task-modal').style.display = 'block';
}

// Modal handling
document.getElementById('add-task-btn').onclick = () => {
    document.getElementById('modal-title').textContent = 'New Task';
    document.getElementById('task-form').reset();
    document.getElementById('task-id').value = '';
    document.getElementById('task-modal').style.display = 'block';
};

document.querySelector('.close').onclick = () => {
    document.getElementById('task-modal').style.display = 'none';
};

document.getElementById('task-form').onsubmit = async (e) => {
    e.preventDefault();
    
    const taskData = {
        title: document.getElementById('task-title').value,
        description: document.getElementById('task-description').value,
        priority: document.getElementById('task-priority').value,
        category: document.getElementById('task-category').value || null,
        due_date: document.getElementById('task-due-date').value || null
    };
    
    const taskId = document.getElementById('task-id').value;
    if (taskId) {
        await updateTask(taskId, taskData);
    } else {
        await createTask(taskData);
    }
    
    document.getElementById('task-modal').style.display = 'none';
    await loadData();
};

// Filters
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks(currentTasks, currentFilter);
    };
});

// Initialize
loadData();
