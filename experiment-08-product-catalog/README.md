# Experiment 8 — Product Catalog using MongoDB and Mongoose

## Aim
Build a Product Catalog Management System using MongoDB and Mongoose with CRUD and search.

## Technologies
Node.js, Express.js, MongoDB, Mongoose, dotenv

## How to Run
```bash
cd experiment-08-product-catalog
npm install
# Edit .env with your MongoDB URI
npm start
```

## Product Schema
| Field | Type | Validation |
|-------|------|-----------|
| productId | String | Required, Unique |
| productName | String | Required |
| price | Number | Required, ≥ 0 |
| stock | Number | Required, ≥ 0 |
| category | String | Default: "General" |

## API Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/products` | Get all products |
| GET | `/products/search?name=phone` | Search by name |
| GET | `/products/:id` | Get by MongoDB ID |
| POST | `/products` | Create product |
| PUT | `/products/:id` | Update product |
| DELETE | `/products/:id` | Delete product |

## Architecture
```
Client (Postman)
      ↓
Express API
      ↓
Mongoose ODM
      ↓
MongoDB (Atlas or Local)
      ↓
JSON Response
```

## MongoDB Atlas Setup
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create free account / Sign in
3. Create a free cluster (M0 Sandbox)
4. Create a database user (Database Access → Add User)
5. Allow your IP (Network Access → Add IP → Allow from Anywhere for testing)
6. Click "Connect" → "Drivers" → Copy connection string
7. Paste into `.env` file, replacing `<username>`, `<password>`, `<cluster>`

## Key Concepts

### MongoDB
A NoSQL database that stores data as JSON-like documents (BSON) in collections.

### Collection
A group of documents (like a table in SQL). Example: `products` collection.

### Document
A single record in a collection (like a row in SQL). Example: one product.

### Mongoose
An ODM (Object Data Modeling) library for MongoDB. It provides schema validation, type casting, and query building.

### Schema
A Mongoose schema defines the structure and validation rules for documents.

### Model
A Mongoose model is a constructor compiled from a schema. It provides methods for CRUD operations.

### Environment Variables
Sensitive configuration (database URIs, secrets) stored in `.env` files. Never hard-code them in source code.

## Viva Explanation

**Q: What is MongoDB?** MongoDB is a NoSQL document database that stores data in flexible JSON-like documents instead of tables and rows.

**Q: What is Mongoose?** Mongoose is an ODM library that provides schema-based modeling for MongoDB in Node.js.

**Q: What is a connection string?** A URI that contains the database host, credentials, and database name used to connect to MongoDB.

**Q: Why use .env files?** To keep sensitive data like database passwords and API keys out of source code and version control.
