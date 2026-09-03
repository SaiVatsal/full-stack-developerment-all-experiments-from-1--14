# Experiment 5 — Node.js and Express REST API

## Aim
Create a Node.js and Express.js backend with middleware, routing, and REST API for student management.

## Technologies
- Node.js
- Express.js
- JavaScript

## Folder Structure
```
experiment-05-node-express/
├── server.js           # Express server with middleware
├── routes/
│   └── students.js     # Student CRUD routes
├── package.json
└── README.md
```

## How to Run
```bash
cd experiment-05-node-express
npm install
npm start
```
Server runs at: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Purpose | Status |
|--------|----------|---------|--------|
| GET | `/students` | Get all students | 200 |
| GET | `/students/:id` | Get one student | 200, 404 |
| POST | `/students` | Add student | 201, 400 |
| PUT | `/students/:id` | Update student | 200, 400, 404 |
| DELETE | `/students/:id` | Delete student | 200, 404 |

## Sample Requests (using curl or Postman)

### GET all students
```bash
curl http://localhost:3000/students
```

### GET student by ID
```bash
curl http://localhost:3000/students/1
```

### POST — Create student
```bash
curl -X POST http://localhost:3000/students -H "Content-Type: application/json" -d "{\"name\":\"Alice\",\"department\":\"ECE\",\"year\":2,\"email\":\"alice@example.com\"}"
```

### PUT — Update student
```bash
curl -X PUT http://localhost:3000/students/1 -H "Content-Type: application/json" -d "{\"year\":4}"
```

### DELETE — Remove student
```bash
curl -X DELETE http://localhost:3000/students/1
```

## Key Concepts

### Node.js
Node.js is a JavaScript runtime that allows you to run JavaScript outside the browser — on the server. It uses Chrome's V8 engine and is event-driven and non-blocking.

### Express.js
Express.js is a minimal web framework for Node.js that makes it easy to create web servers and REST APIs. It provides routing, middleware support, and HTTP utility methods.

### Middleware
Middleware functions are functions that execute during the request-response cycle. They have access to `req`, `res`, and `next()`.

**Middleware in this project:**
1. `express.json()` — Parses JSON request bodies
2. Request Logger — Logs method, URL, timestamp, status, response time
3. Timestamp — Adds server timestamp to each request

### Routing
Express routing maps HTTP methods and URLs to handler functions. Example: `app.get('/students', handler)` handles GET requests to `/students`.

### REST API
REST (Representational State Transfer) uses HTTP methods to perform CRUD operations:
- **GET** = Read
- **POST** = Create
- **PUT** = Update
- **DELETE** = Delete

### JSON
JSON (JavaScript Object Notation) is a lightweight data format for exchanging data between client and server.

## Viva Explanation

**Q: What is Node.js?**
Node.js is a JavaScript runtime built on Chrome's V8 engine that lets you run JavaScript on the server side. It's event-driven and non-blocking, making it efficient for I/O operations.

**Q: What is Express.js?**
Express.js is a minimal web framework for Node.js. It simplifies creating web servers with routing, middleware, and HTTP methods.

**Q: What is middleware?**
Middleware is a function that runs between receiving a request and sending a response. It can modify the request, response, or end the cycle. `next()` passes control to the next middleware.

**Q: What is routing?**
Routing determines how an application responds to a specific URL and HTTP method. Express uses `app.get()`, `app.post()`, `app.put()`, `app.delete()` to define routes.

**Q: What is a REST API?**
A REST API is an interface that follows REST principles, using HTTP methods (GET, POST, PUT, DELETE) to perform operations on resources identified by URLs.
