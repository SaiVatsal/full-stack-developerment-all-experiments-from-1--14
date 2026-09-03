# Experiment 7 — Notes Management REST API with CRUD

## Aim
Build a Notes Management REST API with complete CRUD operations.

## Technologies
Node.js, Express.js

## How to Run
```bash
cd experiment-07-notes-api
npm install
npm start
```

## Note Structure
```json
{
  "id": 1,
  "title": "Meeting Notes",
  "content": "Discuss project milestones",
  "createdAt": "2026-07-20"
}
```

## API Endpoints

| Method | Endpoint | CRUD | Purpose |
|--------|----------|------|---------|
| POST | `/notes` | **Create** | Add a new note |
| GET | `/notes` | **Read** | Get all notes |
| GET | `/notes/:id` | **Read** | Get one note |
| PUT | `/notes/:id` | **Update** | Edit a note |
| DELETE | `/notes/:id` | **Delete** | Remove a note |

## CRUD Explained
| Operation | HTTP Method | What It Does |
|-----------|-----------|-------------|
| **C**reate | POST | Adds a new resource |
| **R**ead | GET | Retrieves existing resources |
| **U**pdate | PUT | Modifies an existing resource |
| **D**elete | DELETE | Removes a resource |

## Architecture
```
Client (Postman/Thunder Client)
        ↓
Express Server (port 3000)
        ↓
Router (/notes)
        ↓
Route Handlers (CRUD logic)
        ↓
In-memory Data Array
        ↓
JSON Response
```

## Postman Test Requests

### Create Note (POST)
```
POST http://localhost:3000/notes
Body: { "title": "Study Plan", "content": "Prepare for exams" }
Expected: 201
```

### Read All Notes (GET)
```
GET http://localhost:3000/notes
Expected: 200
```

### Read One Note (GET)
```
GET http://localhost:3000/notes/1
Expected: 200
```

### Update Note (PUT)
```
PUT http://localhost:3000/notes/1
Body: { "title": "Updated Meeting Notes" }
Expected: 200
```

### Delete Note (DELETE)
```
DELETE http://localhost:3000/notes/1
Expected: 200
```

### Invalid ID (GET)
```
GET http://localhost:3000/notes/999
Expected: 404
```

### Missing Title (POST)
```
POST http://localhost:3000/notes
Body: { "content": "No title" }
Expected: 400
```

### Missing Content (POST)
```
POST http://localhost:3000/notes
Body: { "title": "No content" }
Expected: 400
```

### Unknown Route
```
GET http://localhost:3000/unknown
Expected: 404
```

## Viva Explanation

**Q: What is CRUD?** CRUD stands for Create, Read, Update, Delete — the four basic database operations mapped to HTTP methods POST, GET, PUT, DELETE.

**Q: Why use separate route files?** Separating routes into their own files keeps code organized and maintainable. Each file handles a specific resource.

**Q: What does express.json() do?** It parses incoming JSON request bodies and makes them available on `req.body`.

**Q: What happens if you POST without a title?** The server validates the input and returns status 400 (Bad Request) with a message "Title cannot be empty".

**Q: What is the difference between status 200 and 201?** 200 means the request was successful (for GET, PUT, DELETE). 201 means a new resource was created (for POST).
