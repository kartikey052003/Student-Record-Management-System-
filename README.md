# 🎓 Student Record Management System

A full-stack CRUD web app built with **Node.js**, **Express**, and **MongoDB**.

---

## 📁 Project Structure

```
student-app/
├── models/
│   └── Student.js       # Mongoose schema
├── routes/
│   └── students.js      # All 5 API routes
├── public/
│   └── index.html       # Frontend (HTML + JS)
├── server.js            # Express app entry point
├── .env                 # Environment variables
└── package.json
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally **or** a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) URI

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
Edit `.env`:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/studentdb
```
For Atlas: replace `MONGO_URI` with your connection string.

### 4. Start the server
```bash
node server.js
# or for live reload:
npx nodemon server.js
```

### 5. Open in browser
```
http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/students` | Fetch all students |
| POST | `/api/students` | Add a new student |
| GET | `/api/students/:id` | Get one student by ID |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete a student |

### Example – Add a student (POST)
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Riya Sharma","rollNumber":"CS001","branch":"CSE","marks":91}'
```

---

## 🗂 Student Schema

| Field | Type | Rules |
|-------|------|-------|
| `name` | String | Required |
| `rollNumber` | String | Required, unique |
| `branch` | String | Optional |
| `marks` | Number | 0–100 |
| `createdAt` | Date | Auto (timestamps) |

---

## ✅ Deliverables

- [x] Server connects to MongoDB and starts with `node server.js`
- [x] All 5 API endpoints return correct JSON responses
- [x] HTML page lists all students from the database
- [x] Form to add a new student works end-to-end
- [x] Delete button removes a student and refreshes the list
- [x] **Bonus:** Edit student details inline via the form (pre-filled on Edit click)
