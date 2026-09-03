# Experiment 9 — Movie Collection CRUD Application

## Aim
Build a Movie Collection CRUD application with MongoDB/Mongoose demonstrating persistent storage.

## Technologies
Node.js, Express.js, MongoDB, Mongoose

## How to Run
```bash
cd experiment-09-movie-collection
npm install
# Edit .env with your MongoDB URI
npm start
```

## Movie Schema
| Field | Type | Validation |
|-------|------|-----------|
| movieId | String | Required, Unique |
| movieTitle | String | Required |
| genre | String | Required |
| releaseYear | Number | Required, 1888–2030 |
| language | String | Default: "English" |
| rating | Number | Required, 1–10 |

## API Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/movies` | Get all movies |
| GET | `/movies/search?title=...` | Search by title |
| GET | `/movies/search?genre=...` | Search by genre |
| GET | `/movies/:id` | Get movie by ID |
| POST | `/movies` | Create movie |
| PUT | `/movies/:id` | Update movie |
| DELETE | `/movies/:id` | Delete movie |

## Persistence Test
This is the key demonstration:
1. Start server: `npm start`
2. Create a movie: `POST /movies` with body
3. Confirm it exists: `GET /movies`
4. **Stop server** (Ctrl+C)
5. **Restart server**: `npm start`
6. Fetch movies: `GET /movies`
7. ✅ **Confirm the movie still exists** — This proves database persistence!

## Sample POST Body
```json
{
  "movieId": "MOV001",
  "movieTitle": "Inception",
  "genre": "Sci-Fi",
  "releaseYear": 2010,
  "language": "English",
  "rating": 9
}
```

## How to Demonstrate in Lab
1. Show MongoDB Atlas dashboard (database, collection)
2. Start the application
3. Create 2-3 movies via Postman
4. Show movies in Postman response
5. Show same movies in Atlas dashboard
6. Stop server completely
7. Restart server
8. Fetch movies — they're still there!
9. Search by title and genre
10. Update a movie's rating
11. Delete a movie

## Viva Explanation

**Q: What is persistence?** Persistence means data survives beyond the application's runtime. When using MongoDB, data is stored on disk and remains available even after the server restarts.

**Q: How is this different from in-memory storage?** In-memory arrays (Experiments 5-7) lose all data when the server stops. MongoDB stores data permanently on disk.

**Q: What is Mongoose?** Mongoose is an ODM that provides schema-based validation and CRUD methods for MongoDB in Node.js.

**Q: What does the search endpoint do?** It uses MongoDB's `$regex` operator to find movies whose title or genre matches the search term (case-insensitive).
