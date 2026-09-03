/**
 * Experiment 2 — HTTP Request-Response Cycle
 * Demonstrates GET and POST requests with visual cycle animation
 */

const API_URL = '/students';

// DOM
const studentForm = document.getElementById('studentForm');
const formMessage = document.getElementById('formMessage');
const studentList = document.getElementById('studentList');
const refreshBtn = document.getElementById('refreshBtn');
const requestLog = document.getElementById('requestLog');
const cycleSteps = document.querySelectorAll('.cycle-step');

// ============================================
// CYCLE ANIMATION — Highlight steps during request
// ============================================
async function animateCycle(stepIds) {
    for (const id of stepIds) {
        cycleSteps.forEach(s => s.classList.remove('active'));
        document.getElementById(id).classList.add('active');
        await new Promise(resolve => setTimeout(resolve, 300));
    }
    setTimeout(() => {
        cycleSteps.forEach(s => s.classList.remove('active'));
    }, 500);
}

// ============================================
// REQUEST LOG
// ============================================
function logRequest(method, url, status, time) {
    const placeholder = requestLog.querySelector('.log-placeholder');
    if (placeholder) placeholder.remove();

    const methodClass = method === 'GET' ? 'log-get' : 'log-post';
    const statusClass = status < 400 ? 'log-status-ok' : 'log-status-err';

    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = `
        <span class="${methodClass}">${method}</span> ${url}
        → <span class="${statusClass}">${status}</span>
        <span class="log-time">(${time}ms)</span>
    `;

    requestLog.prepend(entry);
}

// ============================================
// GET /students — Fetch all students
// ============================================
async function loadStudents() {
    studentList.innerHTML = '<p class="loading">Loading students...</p>';

    // Animate cycle: Browser → DNS → Request → Server → Data → Response → Render
    animateCycle(['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7']);

    const start = performance.now();

    try {
        const response = await fetch(API_URL);
        const time = Math.round(performance.now() - start);
        const data = await response.json();

        logRequest('GET', API_URL, response.status, time);

        studentList.innerHTML = '';

        if (data.data.length === 0) {
            studentList.innerHTML = '<p class="loading">No students found. Add one above!</p>';
            return;
        }

        data.data.forEach(student => {
            const card = document.createElement('div');
            card.className = 'student-card';
            card.innerHTML = `
                <div class="student-info">
                    <h3>${student.name}</h3>
                    <p>${student.department} — Year ${student.year}</p>
                </div>
                <span class="student-id">ID: ${student.id}</span>
            `;
            studentList.appendChild(card);
        });

    } catch (error) {
        studentList.innerHTML = '<p class="loading" style="color:#ef4444;">Failed to load. Is the server running?</p>';
        logRequest('GET', API_URL, 'ERR', Math.round(performance.now() - start));
    }
}

// ============================================
// POST /students — Create new student
// ============================================
async function createStudent(e) {
    e.preventDefault();

    const body = {
        name: document.getElementById('name').value.trim(),
        department: document.getElementById('department').value.trim(),
        year: parseInt(document.getElementById('year').value)
    };

    if (!body.name || !body.department) {
        showMessage('Name and Department are required!', 'error');
        return;
    }

    // Animate cycle
    animateCycle(['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7']);

    const start = performance.now();

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });

        const time = Math.round(performance.now() - start);
        const data = await response.json();

        logRequest('POST', API_URL, response.status, time);

        if (response.ok) {
            showMessage(`Student "${data.data.name}" created successfully! (Status: ${response.status})`, 'success');
            studentForm.reset();
            loadStudents();
        } else {
            showMessage(data.message || 'Failed to create student.', 'error');
        }

    } catch (error) {
        showMessage('Failed to connect to server.', 'error');
        logRequest('POST', API_URL, 'ERR', Math.round(performance.now() - start));
    }
}

// ============================================
// SHOW MESSAGE
// ============================================
function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `message ${type}`;
    formMessage.style.display = 'block';
    setTimeout(() => { formMessage.style.display = 'none'; }, 4000);
}

// ============================================
// EVENT LISTENERS
// ============================================
studentForm.addEventListener('submit', createStudent);
refreshBtn.addEventListener('click', loadStudents);

// Initial load
loadStudents();
