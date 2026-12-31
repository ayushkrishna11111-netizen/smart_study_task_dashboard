/**
 * Unit 1 — Smart Study & Task Dashboard
 * Pure Vanilla ES6+ JavaScript app.js
 */

document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEYS = {
        TASKS: 'study_dashboard_tasks',
        NOTES: 'study_dashboard_notes',
        PROXY: 'study_dashboard_proxy'
    };

    let tasks = loadTasks();
    let currentFilter = 'all';
    let searchQuery = '';
    let editingId = null;

    const taskForm = document.getElementById('taskForm');
    const taskInput = document.getElementById('taskInput');
    const taskPriority = document.getElementById('taskPriority');
    const taskSubmitBtn = document.getElementById('taskSubmitBtn');
    const editingTaskId = document.getElementById('editingTaskId');
    const taskList = document.getElementById('taskList');
    const emptyTaskState = document.getElementById('emptyTaskState');
    const searchInput = document.getElementById('searchInput');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const clearCompletedBtn = document.getElementById('clearCompletedBtn');

    const headerTotalCount = document.getElementById('headerTotalCount');
    const headerCompletedCount = document.getElementById('headerCompletedCount');

    const donutProgressCircle = document.getElementById('donutProgressCircle');
    const donutPercentage = document.getElementById('donutPercentage');
    const progressBarFill = document.getElementById('progressBarFill');
    const progressStatusText = document.getElementById('progressStatusText');

    const studyNotes = document.getElementById('studyNotes');
    const saveStatus = document.getElementById('saveStatus');

    const aiActionSelect = document.getElementById('aiActionSelect');
    const aiProxyUrlInput = document.getElementById('aiProxyUrlInput');
    const aiGenerateBtn = document.getElementById('aiGenerateBtn');
    const aiOutputContainer = document.getElementById('aiOutputContainer');
    const aiOutputTitle = document.getElementById('aiOutputTitle');
    const aiOutputContent = document.getElementById('aiOutputContent');
    const aiModeIndicator = document.getElementById('aiModeIndicator');

    initNotes();
    initProxyUrl();
    renderAll();

    function loadTasks() {
        const stored = localStorage.getItem(STORAGE_KEYS.TASKS);
        if (stored) {
            try { return JSON.parse(stored); } catch (e) { console.error(e); }
        }
        return [
            { id: '1', text: 'Review Chapter 1: Core Fundamentals', priority: 'high', completed: false },
            { id: '2', text: 'Complete practice exercises & review notes', priority: 'medium', completed: true },
            { id: '3', text: 'Prepare summary flashcards for quiz', priority: 'low', completed: false }
        ];
    }

    function saveTasks() {
        localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    }

    function renderAll() {
        renderTasks();
        renderProgress();
    }

    function renderTasks() {
        let filtered = tasks.filter(task => {
            if (currentFilter === 'pending') return !task.completed;
            if (currentFilter === 'completed') return task.completed;
            return true;
        });

        if (searchQuery) {
            filtered = filtered.filter(task => task.text.toLowerCase().includes(searchQuery));
        }

        if (filtered.length === 0) {
            taskList.innerHTML = '';
            emptyTaskState.classList.remove('hidden');
            return;
        }

        emptyTaskState.classList.add('hidden');
        taskList.innerHTML = filtered.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <div class="task-left">
                    <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} aria-label="Mark completed">
                    <span class="task-text">${escapeHTML(task.text)}</span>
                </div>
                <div class="task-right">
                    <span class="badge badge-${task.priority}">${task.priority}</span>
                    <div class="task-actions">
                        <button class="icon-btn edit-btn" title="Edit">✏️</button>
                        <button class="icon-btn delete-btn delete" title="Delete">🗑️</button>
                    </div>
                </div>
            </li>
        `).join('');
    }

    function renderProgress() {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

        headerTotalCount.textContent = total;
        headerCompletedCount.textContent = completed;
        progressBarFill.style.width = `${percentage}%`;
        progressStatusText.textContent = `${completed} of ${total} tasks completed (${percentage}%)`;

        const circumference = 251.2;
        const offset = circumference - (percentage / 100) * circumference;
        donutProgressCircle.style.strokeDashoffset = offset;
        donutPercentage.textContent = `${percentage}%`;
    }

    function initNotes() {
        const savedNotes = localStorage.getItem(STORAGE_KEYS.NOTES);
        studyNotes.value = savedNotes !== null ? savedNotes : "Welcome to Unit 1 Study Notes!\n\n- Key Concept 1: Task prioritization helps focus on high-impact objectives.\n- Key Concept 2: Breaking down study units reduces cognitive overload.\n- Auto-saves instantly to LocalStorage.";

        let saveTimeout;
        studyNotes.addEventListener('input', () => {
            saveStatus.textContent = 'Saving...';
            saveStatus.style.color = '#f59e0b';
            saveStatus.style.background = '#fef3c7';

            clearTimeout(saveTimeout);
            saveTimeout = setTimeout(() => {
                localStorage.setItem(STORAGE_KEYS.NOTES, studyNotes.value);
                saveStatus.textContent = 'Saved';
                saveStatus.style.color = '#10b981';
                saveStatus.style.background = '#d1fae5';
            }, 400);
        });
    }

    function initProxyUrl() {
        const savedProxy = localStorage.getItem(STORAGE_KEYS.PROXY);
        if (savedProxy) aiProxyUrlInput.value = savedProxy;
        aiProxyUrlInput.addEventListener('input', () => {
            localStorage.setItem(STORAGE_KEYS.PROXY, aiProxyUrlInput.value.trim());
        });
    }

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        const priority = taskPriority.value;
        if (!text) return;

        if (editingId) {
            tasks = tasks.map(t => t.id === editingId ? { ...t, text, priority } : t);
            editingId = null;
            taskSubmitBtn.textContent = 'Add Task';
            editingTaskId.value = '';
        } else {
            tasks.unshift({ id: Date.now().toString(), text, priority, completed: false });
        }
        taskInput.value = '';
        taskPriority.value = 'medium';
        saveTasks();
        renderAll();
    });

    aiGenerateBtn.addEventListener('click', async () => {
        const action = aiActionSelect.value;
        const proxyUrl = aiProxyUrlInput.value.trim();
        const notesContent = studyNotes.value.trim();

        aiOutputContainer.classList.remove('hidden');
        aiOutputTitle.textContent = getActionTitle(action);
        aiOutputContent.textContent = 'Generating AI study insights...';
        aiGenerateBtn.disabled = true;
        aiGenerateBtn.style.opacity = '0.7';

        if (!proxyUrl) {
            setTimeout(() => {
                aiModeIndicator.textContent = 'Offline Fallback Mode';
                aiModeIndicator.style.background = '#fef3c7';
                aiModeIndicator.style.color = '#92400e';
                aiOutputContent.textContent = generateOfflineAIResponse(action, notesContent);
                aiGenerateBtn.disabled = false;
                aiGenerateBtn.style.opacity = '1';
            }, 500);
            return;
        }

        try {
            const response = await fetch(proxyUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action, notes: notesContent })
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            aiModeIndicator.textContent = 'Connected Proxy Mode';
            aiModeIndicator.style.background = '#d1fae5';
            aiModeIndicator.style.color = '#065f46';
            aiOutputContent.textContent = data.result || JSON.stringify(data, null, 2);
        } catch (error) {
            aiModeIndicator.textContent = 'Proxy Error → Offline Fallback';
            aiModeIndicator.style.background = '#fee2e2';
            aiModeIndicator.style.color = '#991b1b';
            aiOutputContent.textContent = `[Notice: Proxy connection failed (${error.message}). Showing Offline Fallback]\n\n` + generateOfflineAIResponse(action, notesContent);
        } finally {
            aiGenerateBtn.disabled = false;
            aiGenerateBtn.style.opacity = '1';
        }
    });

    function getActionTitle(action) {
        switch(action) {
            case 'summarize': return '📝 AI Study Summary';
            case 'quiz': return '❓ Generated Practice Quiz';
            case 'study-plan': return '📅 Recommended Study Plan';
            default: return '✨ AI Study Output';
        }
    }

    function generateOfflineAIResponse(action, notes) {
        const wordCount = notes ? notes.split(/\s+/).length : 0;
        const pendingCount = tasks.filter(t => !t.completed).length;

        if (action === 'summarize') {
            return `=== OFFLINE AI SUMMARY ===\n\n• Notes Length: ~${wordCount} words.\n• Pending Tasks: ${pendingCount} remaining.\n• Takeaway: Focus on high-priority tasks first and regularly review core concepts from your notes.`;
        } else if (action === 'quiz') {
            return `=== OFFLINE AI PRACTICE QUIZ ===\n\nQ1: What is the main purpose of task prioritization?\n   A) Focus on high-impact objectives.\n   B) Delay studying.\n   Correct: A\n\nQ2: How do notes persist?\n   A) LocalStorage.\n   B) Cloud server.\n   Correct: A`;
        } else if (action === 'study-plan') {
            return `=== OFFLINE AI STUDY PLAN ===\n\n1. Phase 1: Complete all High priority tasks.\n2. Phase 2: Review and refine lecture notes.\n3. Phase 3: Self-test using generated quiz questions.`;
        }
        return `Processed request successfully.`;
    }

    function escapeHTML(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
    }

    taskList.addEventListener('click', (e) => {
        const target = e.target;
        const taskItem = target.closest('.task-item');
        if (!taskItem) return;
        const id = taskItem.dataset.id;

        if (target.classList.contains('task-checkbox')) toggleTask(id);
        if (target.closest('.edit-btn')) startEditTask(id);
        if (target.closest('.delete-btn')) deleteTask(id);
    });

    function toggleTask(id) {
        tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        saveTasks();
        renderAll();
    }

    function startEditTask(id) {
        const task = tasks.find(t => t.id === id);
        if (!task) return;
        taskInput.value = task.text;
        taskPriority.value = task.priority;
        editingId = id;
        editingTaskId.value = id;
        taskSubmitBtn.textContent = 'Update Task';
        taskInput.focus();
    }

    function deleteTask(id) {
        tasks = tasks.filter(t => t.id !== id);
        if (editingId === id) {
            editingId = null;
            taskInput.value = '';
            taskSubmitBtn.textContent = 'Add Task';
        }
        saveTasks();
        renderAll();
    }

    clearCompletedBtn.addEventListener('click', () => {
        tasks = tasks.filter(t => !t.completed);
        saveTasks();
        renderAll();
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTasks();
        });
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        renderTasks();
    });
});
