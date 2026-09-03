# Experiment 2 — HTTP Request-Response Cycle

## Aim
Demonstrate the complete HTTP Request-Response cycle including DNS concept, client-server communication, HTTP methods, status codes, and browser Developer Tools.

---

## Technologies Used
- HTML5, CSS3, Vanilla JavaScript
- Node.js, Express.js

---

## Architecture Diagram

```
Browser (Client)
      ↓
DNS Lookup (localhost → 127.0.0.1)
      ↓
Server (Node.js on port 3000)
      ↓
Express Router
      ↓
Route Handler (/students)
      ↓
Data Layer (In-memory array)
      ↓
HTTP Response (JSON)
      ↓
Browser renders data
```

---

## How to Run

```bash
cd experiment-02-http-cycle
npm install
npm start
```

Open: `http://localhost:3000`

---

## Network Testing — Developer Tools Steps

1. **Start backend**: `npm start`
2. **Open frontend**: Navigate to `http://localhost:3000`
3. **Press F12** to open Developer Tools
4. **Select Network** tab
5. **Refresh** the page (Ctrl+R)
6. **Select GET request** — click on `students` in the network list
7. **Inspect Headers**:
   - Request URL: `http://localhost:3000/students`
   - Request Method: `GET`
   - Status Code: `200 OK`
8. **Inspect Response**:
   - Click "Response" tab to see JSON data
9. **Submit student form** — fill in name, department, year and click Submit
10. **Observe POST request** — new `students` entry appears in Network tab with method POST

---

## Observation Table

| # | Request | Method | URL | Status | Purpose | Response |
|---|---------|--------|-----|--------|---------|----------|
| 1 | Load students | GET | `/students` | 200 | Fetch all students | JSON array of students |
| 2 | View student | GET | `/students/1` | 200 | Fetch student by ID | Single student JSON |
| 3 | Invalid student | GET | `/students/999` | 404 | Student not found | Error message |
| 4 | Add student | POST | `/students` | 201 | Create new student | New student JSON |
| 5 | Invalid request | POST | `/students` | 400 | Missing required fields | Validation error |

---

## HTTP Request-Response Cycle — Explained

### Step 1: User Action
The user opens `http://localhost:3000` in the browser or clicks a button.

### Step 2: DNS Lookup
The browser resolves `localhost` to IP address `127.0.0.1` using DNS. In production, DNS translates domain names like `google.com` to IP addresses.

### Step 3: HTTP Request
The browser creates an HTTP request with:
- **Method**: GET or POST
- **URL**: `/students`
- **Headers**: Content-Type, Accept, etc.
- **Body**: JSON data (for POST requests)

### Step 4: Server Receives Request
Node.js Express server receives the request and routes it to the correct handler based on the URL and method.

### Step 5: Data Processing
The route handler processes the request — reads data, validates input, creates/updates records.

### Step 6: HTTP Response
The server sends back an HTTP response with:
- **Status Code**: 200, 201, 400, 404, 500
- **Headers**: Content-Type: application/json
- **Body**: JSON data

### Step 7: Browser Renders
JavaScript receives the response, parses JSON, and updates the DOM to display the data.

---

## Viva Explanation

### What is DNS?
DNS (Domain Name System) is like a phonebook for the internet. It converts human-readable domain names (like `google.com`) into IP addresses (like `142.250.195.14`) that computers use to locate servers. When you type `localhost`, DNS resolves it to `127.0.0.1` (your own computer).

### What is REST API?
REST (Representational State Transfer) API is a set of rules for building web services. It uses standard HTTP methods (GET, POST, PUT, DELETE) to perform operations on resources identified by URLs. For example, `GET /students` returns all students, and `POST /students` creates a new student.

### Why is HTTPS safer than HTTP?
HTTPS encrypts data between the browser and server using TLS/SSL. With HTTP, data is sent as plain text and can be intercepted by attackers. HTTPS ensures:
- **Encryption**: Data cannot be read by third parties
- **Authentication**: Verifies the server's identity
- **Integrity**: Data cannot be modified in transit

### GET vs POST

| Feature | GET | POST |
|---------|-----|------|
| Purpose | Retrieve data | Send/create data |
| Data location | URL query string | Request body |
| Visibility | Visible in URL | Hidden in body |
| Caching | Can be cached | Not cached |
| Idempotent | Yes (same result each time) | No (creates new resource each time) |
| Example | `GET /students` | `POST /students` with body |

### Steps in HTTP Request-Response Cycle
1. User performs action (click, form submit, page load)
2. Browser resolves domain name via DNS
3. Browser creates HTTP request (method, URL, headers, body)
4. Request travels to server via TCP/IP
5. Server receives and routes the request
6. Server processes request (query data, validate, etc.)
7. Server creates HTTP response (status code, headers, body)
8. Response travels back to browser
9. Browser parses response and updates the page
