# Experiment 4 — To-Do App using JavaScript, DOM, Fetch API and Local Storage

## Aim
Build a To-Do application that demonstrates DOM Manipulation, Fetch API, and Local Storage.

---

## Technologies Used
- HTML5
- CSS3
- Vanilla JavaScript

---

## How to Run
1. Open `index.html` in any web browser.
2. No server or build tool needed.

---

## How the Application Works

### API Tasks Flow
```
API (jsonplaceholder.typicode.com/todos)
        ↓
   fetch()
        ↓
   response.json()
        ↓
   JavaScript processes data
        ↓
   DOM renders tasks on screen
```

### User-Created Tasks Flow
```
User types task
        ↓
   Input captured
        ↓
   JavaScript creates object
        ↓
   Pushed to array
        ↓
   localStorage.setItem()
        ↓
   DOM renders on screen

   --- On page refresh ---

   localStorage.getItem()
        ↓
   JSON.parse()
        ↓
   Array restored
        ↓
   DOM renders tasks again
```

---

## Features

| Feature | How It Works |
|---------|-------------|
| Fetch API Tasks | On page load, fetches 10 tasks from `jsonplaceholder.typicode.com/todos` |
| Add Task | User types task, clicks Add or presses Enter |
| Complete Task | Click checkbox to toggle completed/pending |
| Delete Task | Click ✕ button to remove task |
| Filter | All / Completed / Pending buttons filter displayed tasks |
| Task Counter | Shows total, completed, and pending counts |
| LocalStorage | User-created tasks persist across page refreshes |
| Error Handling | Handles empty input, API failure, and localStorage errors |

---

## Key Concepts Explained

### 1. DOM Manipulation
The Document Object Model (DOM) represents the HTML page as a tree of objects. JavaScript can create, modify, and remove HTML elements dynamically.

**Methods used:**
| Method | Purpose |
|--------|---------|
| `document.createElement()` | Create new HTML elements |
| `appendChild()` | Add element as child of another |
| `querySelector()` | Select single element by CSS selector |
| `querySelectorAll()` | Select multiple elements |
| `addEventListener()` | Attach event handlers (click, keypress) |
| `classList.add/remove/toggle` | Modify CSS classes |
| `.textContent` | Set text content of element |
| `.innerHTML` | Set HTML content |

### 2. Fetch API
The Fetch API provides a modern way to make HTTP requests from JavaScript.

```javascript
const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10');
const data = await response.json();
```

- `fetch(url)` — sends an HTTP GET request
- Returns a **Promise** that resolves to a **Response** object
- `response.json()` — parses the response body as JSON
- `response.ok` — `true` if status is 200–299

### 3. Local Storage
LocalStorage allows storing key-value pairs in the browser that persist even after closing the browser.

| Method | Purpose |
|--------|---------|
| `localStorage.setItem(key, value)` | Save data |
| `localStorage.getItem(key)` | Retrieve data |
| `JSON.stringify(object)` | Convert JavaScript object to JSON string for storage |
| `JSON.parse(string)` | Convert JSON string back to JavaScript object |

**Important:** localStorage only stores strings. You must use `JSON.stringify()` before saving objects and `JSON.parse()` after retrieving them.

### 4. Session Storage
Similar to localStorage but data is cleared when the browser tab is closed.

| Feature | localStorage | sessionStorage |
|---------|-------------|----------------|
| Persistence | Until manually cleared | Until tab is closed |
| Scope | All tabs of same origin | Single tab only |
| Size | ~5MB | ~5MB |

### 5. JSON
JavaScript Object Notation — a lightweight data format for exchanging data between client and server.

```json
{
  "id": 1,
  "text": "Learn JavaScript",
  "completed": false
}
```

### 6. addEventListener()
Attaches an event handler to an element without overwriting existing handlers.

```javascript
button.addEventListener('click', () => {
    // This runs when button is clicked
});
```

Common events: `click`, `keypress`, `change`, `submit`, `DOMContentLoaded`

### 7. response.json()
A method on the Fetch API Response object that reads the response body and parses it as JSON, returning a Promise.

### 8. Dynamic HTML Creation
Instead of writing HTML in the file, we create elements using JavaScript:
```javascript
const div = document.createElement('div');
div.className = 'task-item';
div.textContent = 'My Task';
taskList.appendChild(div);
```

---

## Expected Output
- ✅ Tasks fetched from API and displayed
- ✅ Tasks displayed dynamically using DOM
- ✅ User can add tasks
- ✅ User can complete tasks
- ✅ User can mark as pending
- ✅ User can delete tasks
- ✅ Filters work (All / Completed / Pending)
- ✅ User-created tasks survive page refresh (localStorage)
- ✅ Responsive UI (mobile, tablet, desktop)

---

## Viva Explanation

**Q: What is the DOM?**
The DOM (Document Object Model) is a programming interface for HTML documents. It represents the page as a tree structure where each node is an object representing part of the document. JavaScript can manipulate this tree to change content, structure, and style.

**Q: What is the Fetch API?**
The Fetch API is a modern JavaScript interface for making HTTP requests (like GET and POST). It replaces the older XMLHttpRequest and returns Promises for cleaner async code.

**Q: What is localStorage?**
localStorage is a Web Storage API that allows JavaScript to store key-value pairs in the browser. Data persists even after closing the browser. Maximum size is approximately 5MB per origin.

**Q: Difference between localStorage and sessionStorage?**
localStorage data persists forever until cleared. sessionStorage data is cleared when the browser tab is closed.

**Q: Why use JSON.stringify and JSON.parse?**
localStorage only stores strings. To store JavaScript objects or arrays, we convert them to JSON strings using `JSON.stringify()`. To retrieve them, we convert back using `JSON.parse()`.

**Q: What does addEventListener do?**
It attaches an event handler function to an HTML element. When the specified event occurs (click, keypress, etc.), the function executes. It doesn't overwrite existing event handlers.
