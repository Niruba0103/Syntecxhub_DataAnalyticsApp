# Syntecxhub Data Analytics API

## 🚀 Project Overview
This project is a **Data Analytics API** built with **Node.js, Express, and MongoDB**.  
It provides analytics on notes data, such as:

- Number of notes per category
- Posts per month
- User-specific notes within a date range

The API uses **MongoDB Aggregation Pipeline** with `$match`, `$group`, `$project`, and `$sort` stages.

---

## 🧱 Tech Stack
- **Node.js** – Backend runtime
- **Express.js** – REST API framework
- **MongoDB** – Database
- **Mongoose** – MongoDB ODM
- **Postman** – API testing

---

## 📂 Project Structure

```

Syntecxhub_DataAnalyticsApp/
│── models/
│   └── Note.js
│── routes/
│   └── analyticsRoutes.js
│── app.js
│── .env
│── package.json
└── README.md

````

---

## ⚡ Setup Instructions

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/Syntecxhub_DataAnalyticsApp.git
cd Syntecxhub_DataAnalyticsApp
````

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with your MongoDB connection string:

```
MONGO_URI=mongodb://127.0.0.1:27017/analyticsDB
PORT=5000
```

4. Start the server:

```bash
node app.js
```

Server should start:

```
Server running on port 5000
MongoDB Connected
```

---

## 📡 API Endpoints

### 1️⃣ Test Endpoint

Check if database has data:

```
GET /api/analytics/check
```

**Response Example:**

```json
[
  {
    "_id": "64f1a9c34b2d9c88a7e6f321",
    "title": "First Analytics Note",
    "category": "Work",
    "userId": "65f1a9c34b2d9c88a7e6f321",
    "createdAt": "2025-01-15T00:00:00.000Z",
    "__v": 0
  }
]
```

---

### 2️⃣ Notes Count per Category

```
GET /api/analytics/notes-by-category
```

**Response Example:**

```json
[
  { "category": "Work", "count": 1 },
  { "category": "Personal", "count": 3 }
]
```

---

### 3️⃣ Posts per Month

```
GET /api/analytics/posts-per-month
```

**Response Example:**

```json
[
  { "year": 2025, "month": 1, "totalPosts": 4 },
  { "year": 2025, "month": 2, "totalPosts": 6 }
]
```

---

### 4️⃣ User Summary (Filter by User + Date Range)

```
GET /api/analytics/user-summary
```

**Query Parameters:**

| Key    | Value                         |
| ------ | ----------------------------- |
| userId | 24-character MongoDB ObjectId |
| start  | Start date (YYYY-MM-DD)       |
| end    | End date (YYYY-MM-DD)         |

**Response Example:**

```json
[
  { "category": "Work", "totalNotes": 4 },
  { "category": "Study", "totalNotes": 2 }
]
```

---

## 🧪 Testing

* Use **Postman** to test endpoints
* Always **copy the `userId` from MongoDB** (24-character hex string)
* Test `/check` endpoint first to confirm data exists

---

## 📌 Notes

* Aggregation pipeline uses: `$match`, `$group`, `$project`, `$sort`
* Validations prevent errors with invalid `userId`
* Date range filter ensures accurate analytics per user

---

