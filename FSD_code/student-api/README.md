# Student REST API
CRUD API built with Express.js and MongoDB (Mongoose).

## Setup
1. `npm install`
2. Start MongoDB locally, or set `MONGO_URI` to your Atlas string
3. `npm start` (port 5000)

## Endpoints
| Method | Route | Action |
|--------|-------|--------|
| POST | /students | Add a student |
| GET | /students | List all students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Folder structure
    models/Student.js        schema
    routes/studentRoutes.js  CRUD routes
    server.js                entry point
