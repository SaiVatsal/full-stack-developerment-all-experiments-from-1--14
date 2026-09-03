# Experiment 1 — E-Commerce Full-Stack Architecture

## Aim
Understand the architecture of a real full-stack web application and identify the frontend, backend, database, HTTP requests, HTTP methods, status codes, and response time.

---

## Technologies Used
| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | In-memory JavaScript array (for architecture demonstration) |
| Communication | REST API with JSON |

---

## Architecture Diagram

```
Browser (Chrome/Firefox)
        ↓
Frontend (HTML + CSS + JavaScript)
        ↓ HTTP Request (fetch)
Express Backend (Node.js)
        ↓
REST API Routes
        ↓
Database (In-Memory Array)
        ↓
HTTP Response (JSON)
        ↓
Frontend (JavaScript processes response)
        ↓
Browser (DOM updates the page)
```

---

## Component Explanation

### What Frontend Does
The frontend is the part of the application that runs in the user's browser. It displays the user interface (HTML/CSS) and handles user interactions. It sends HTTP requests to the backend using JavaScript `fetch()` and updates the page with the response data.

### What Backend Does
The backend is the server-side application that runs on Node.js. It receives HTTP requests from the frontend, processes them (validates data, queries the database), and sends back HTTP responses. It uses Express.js to define API routes.

### What Database Does
The database stores application data permanently. In this experiment, we use an in-memory JavaScript array to simulate a database for architecture demonstration. In production, you would use MongoDB, PostgreSQL, etc.

### What an API Does
An API (Application Programming Interface) defines a set of rules for how the frontend communicates with the backend. Our REST API uses URLs (endpoints) and HTTP methods to perform operations on data.

### What HTTP Request Means
An HTTP request is a message sent by the client (browser) to the server asking it to perform an action. It contains: method (GET/POST/PUT/DELETE), URL, headers, and optionally a body.

### What HTTP Response Means
An HTTP response is the server's reply to an HTTP request. It contains: status code (200, 404, etc.), headers, and a body (usually JSON data).

### What Status Code Means
A status code is a 3-digit number that tells the client whether the request succeeded or failed.

---

## REST API Endpoints

| Method | Endpoint | Purpose | Status Codes |
|--------|----------|---------|-------------|
| GET | `/api/products` | Get all products | 200 |
| GET | `/api/products/:id` | Get single product | 200, 404 |
| POST | `/api/products` | Create product | 201, 400 |
| PUT | `/api/products/:id` | Update product | 200, 400, 404 |
| DELETE | `/api/products/:id` | Delete product | 200, 404 |

---

## HTTP Methods Demonstrated

| Method | Purpose | Example |
|--------|---------|---------|
| GET | Retrieve data | Fetch product list |
| POST | Create new data | Add a new product |
| PUT | Update existing data | Edit product details |
| DELETE | Remove data | Delete a product |

---

## HTTP Status Codes Used

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST (new resource) |
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Product/route doesn't exist |
| 500 | Internal Server Error | Unexpected server failure |

---

## How to Run

```bash
cd experiment-01-ecommerce-architecture
npm install
npm start
```

Open browser: `http://localhost:3000`

---

## Browser Developer Tools — Observing HTTP Requests

### Steps:
1. Open the application at `http://localhost:3000`
2. Press **F12** to open Developer Tools
3. Click the **Network** tab
4. **Refresh** the page (Ctrl+R)
5. You will see HTTP requests appear in the Network tab
6. **Click on a request** (e.g., `products`)
7. Observe:
   - **Request URL**: `http://localhost:3000/api/products`
   - **Request Method**: `GET`
   - **Status Code**: `200 OK`
   - **Response**: JSON data
   - **Response Time**: Shown in the "Time" column

### Sample Observation Table

| Request | Method | Status Code | Purpose | Response Time |
|---------|--------|-------------|---------|---------------|
| `/api/products` | GET | 200 | Fetch all products | ~5ms |
| `/api/products/1` | GET | 200 | Fetch single product | ~3ms |
| `/api/products` | POST | 201 | Create new product | ~4ms |
| `/api/products/1` | PUT | 200 | Update product | ~3ms |
| `/api/products/1` | DELETE | 200 | Delete product | ~3ms |
| `/api/products/999` | GET | 404 | Product not found | ~2ms |

---

## Request Logging

The server logs every request to the console:

```
[2026-07-20T10:30:00.000Z] GET /api/products — Status: 200 — 5ms
[2026-07-20T10:30:01.000Z] GET /api/products/1 — Status: 200 — 3ms
[2026-07-20T10:30:02.000Z] POST /api/products — Status: 201 — 4ms
```

---

## How I Can Explain This Experiment in Viva

> "In this experiment, I built a small E-Commerce application to understand full-stack web architecture.
>
> The **frontend** is built with HTML, CSS, and JavaScript. It runs in the browser and shows the UI to the user.
>
> The **backend** is built with Node.js and Express.js. It runs on the server and handles API requests.
>
> The frontend communicates with the backend using **HTTP requests** via the JavaScript `fetch()` function.
>
> I created a **REST API** with five endpoints using different **HTTP methods**: GET to retrieve data, POST to create data, PUT to update data, and DELETE to remove data.
>
> Each API response includes a **status code**: 200 means success, 201 means resource created, 400 means bad request, 404 means not found, and 500 means server error.
>
> The backend has a **logging middleware** that records every request's method, URL, timestamp, status code, and response time.
>
> I used an **in-memory array** as a simulated database for demonstration purposes.
>
> I verified everything using **Chrome Developer Tools** by opening the Network tab, refreshing the page, and inspecting individual requests to see the URL, method, status code, response data, and response time."
