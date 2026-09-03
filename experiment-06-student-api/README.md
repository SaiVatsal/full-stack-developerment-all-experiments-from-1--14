# Experiment 6 — Student Management REST API

## Aim
Build a complete Student Management REST API with CRUD, validation, and error handling.

## Technologies
Node.js, Express.js

## How to Run
```bash
cd experiment-06-student-api
npm install
npm start
```

## Folder Structure
```
experiment-06-student-api/
├── server.js
├── routes/
│   └── students.js
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Purpose | Success | Error |
|--------|----------|---------|---------|-------|
| GET | `/students` | Get all students | 200 | — |
| GET | `/students/:id` | Get one student | 200 | 400, 404 |
| POST | `/students` | Create student | 201 | 400 |
| PUT | `/students/:id` | Update student | 200 | 400, 404 |
| DELETE | `/students/:id` | Delete student | 200 | 400, 404 |

## Validation Rules
- Name cannot be empty
- Department cannot be empty
- Year must be between 1 and 4
- Email must be valid format

## Architecture
```
Postman/Thunder Client
        ↓
Express Server (port 3000)
        ↓
Routes (/students)
        ↓
Controller Logic (validation + CRUD)
        ↓
Student Data (in-memory array)
```

## Postman/Thunder Client Test Guide

### 1. Create Student (POST)
- URL: `http://localhost:3000/students`
- Method: POST
- Body (JSON): `{"name":"Alice","department":"ECE","year":2,"email":"alice@example.com"}`
- Expected: 201

### 2. View All Students (GET)
- URL: `http://localhost:3000/students`
- Expected: 200

### 3. View Student by ID (GET)
- URL: `http://localhost:3000/students/1`
- Expected: 200

### 4. Update Student (PUT)
- URL: `http://localhost:3000/students/1`
- Body: `{"year":4}`
- Expected: 200

### 5. Delete Student (DELETE)
- URL: `http://localhost:3000/students/1`
- Expected: 200

### 6. Invalid Student ID (GET)
- URL: `http://localhost:3000/students/999`
- Expected: 404

### 7. Invalid Email (POST)
- Body: `{"name":"Test","department":"CS","email":"invalid"}`
- Expected: 400

### 8. Empty Name (POST)
- Body: `{"name":"","department":"CS"}`
- Expected: 400

### 9. Invalid Year (POST)
- Body: `{"name":"Test","department":"CS","year":5}`
- Expected: 400

### 10. Invalid Route (GET)
- URL: `http://localhost:3000/unknown`
- Expected: 404

## Error Response Format
```json
{
  "success": false,
  "message": "Student not found"
}
```

## Success Response Format
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": { "id": 3, "name": "Alice", "department": "ECE", "year": 2, "email": "alice@example.com" }
}
```

## Viva Explanation

**Q: What is REST API?** REST API is an architectural style for web services that uses HTTP methods to perform CRUD operations on resources identified by URLs.

**Q: What is CRUD?** Create (POST), Read (GET), Update (PUT), Delete (DELETE) — the four basic operations on data.

**Q: What does app.use() do?** `app.use()` registers middleware or routes. Middleware runs on every request, and routes run on matching URLs.

**Q: Route parameter vs query parameter?** Route parameter is part of the URL path (`/students/1`), accessed via `req.params.id`. Query parameter is appended after `?` (`/students?name=Alice`), accessed via `req.query.name`.

**Q: How does Express error handling work?** Express uses middleware with four parameters `(err, req, res, next)` to catch errors. You can also send error status codes manually with `res.status(400).json(...)`.

**Q: Why is JSON used?** JSON is lightweight, human-readable, and natively supported by JavaScript, making it ideal for data exchange between client and server.
