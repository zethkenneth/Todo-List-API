# 📝 To-Do List REST API (Node.js + Express)

A simple RESTful API built with **Node.js** and **Express**, demonstrating how to use **JavaScript Array Methods** (`map`, `filter`, `find`, `reduce`, etc.) to perform Create, Read, Update, Delete, and Search operations on a list of to-do items.

---

## 🚀 Features

- ✅ Create new to-do items  
- 📖 Read all to-dos  
- ✏️ Update specific to-dos  
- ❌ Delete specific or completed to-dos  
- 🔍 Search to-dos by ID or text  
- 📊 Get task statistics (completed vs pending)  
- 🔄 Mark all as completed  
- 🧠 Check if all or some todos are completed  

---

## ⚙️ Tech Stack

- **Node.js** — JavaScript runtime  
- **Express.js** — Web framework for building APIs  
- **Native Array Methods** — for CRUD operations and logic handling  

---

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/todo-list-api.git
   cd todo-list-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the app:
   ```bash
   node app.js
   ```

4. The server runs on:
   ```
   http://localhost:3000
   ```

---

## 🧩 API Endpoints

| Method | Endpoint | Description | Array Methods Used |
|---------|-----------|-------------|--------------------|
| **POST** | `/todos` | Create a new to-do | `.push()` |
| **GET** | `/todos` | Read all to-dos | N/A |
| **PUT** | `/todos?id=1` | Update a specific to-do | `.map()` |
| **DELETE** | `/todos?id=1` | Delete a specific to-do | `.filter()` |
| **GET** | `/todos/search?id=1` or `/todos/search?todo=word` | Search by ID or text | `.find()`, `.filter()` |
| **GET** | `/todos/stats` | Get completed/pending count | `.reduce()` |
| **GET** | `/todos/status` | Check all/some completion | `.every()`, `.some()` |
| **PUT** | `/todos/completed` | Mark all as completed | `.map()` |
| **DELETE** | `/todos/completed` | Delete all completed | `.filter()` |

---

## 🧠 Array Methods Explained

### `.push()`
Used in the **Create** route to add a new item to the `todos` array.

### `.map()`
Used in **Update** and **Complete All** routes to transform or update items immutably.

### `.filter()`
Used in **Delete**, **Search**, and **Delete Completed** routes to return a new array excluding specific elements.

### `.find()`
Used in **Search by ID** to locate a single to-do item.

### `.reduce()`
Used in the **Stats** route to count how many tasks are completed or pending.

### `.every()` & `.some()`
Used in the **Status** route to check overall completion status.

---

## 📋 Example `todos` Data

```js
[
  { id: 1, todo: "Wake Up Early!", completed: true },
  { id: 2, todo: "Brush Teeth!", completed: false },
  { id: 3, todo: "Sleep 10pm", completed: true }
]
```

---

## 🧪 API Testing Examples (Postman / cURL)

Here are practical examples you can test directly in **Postman** or **cURL**.

---

### 🟩 Create a Todo
**Request:**
```bash
curl -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d '{"todo": "Exercise at 6AM"}'
```

**Response:**
```json
{
  "statusCode": 200,
  "data": [
    { "id": 1, "todo": "Wake Up Early!", "completed": true },
    { "id": 2, "todo": "Brush Teeth!", "completed": false },
    { "id": 3, "todo": "Sleep 10pm", "completed": true },
    { "id": 4, "todo": "Exercise at 6AM", "completed": false }
  ]
}
```

---

### 🟦 Read All Todos
**Request:**
```bash
curl -X GET http://localhost:3000/todos
```

**Response:**
```json
{
  "statusCode": 200,
  "data": [
    { "id": 1, "todo": "Wake Up Early!", "completed": true },
    { "id": 2, "todo": "Brush Teeth!", "completed": false },
    { "id": 3, "todo": "Sleep 10pm", "completed": true }
  ]
}
```

---

### 🟨 Update a Todo
**Request:**
```bash
curl -X PUT "http://localhost:3000/todos?id=2" -H "Content-Type: application/json" -d '{"todo": "Brush Teeth and Floss", "completed": true}'
```

**Response:**
```json
{
  "statusCode": 200,
  "data": [
    { "id": 1, "todo": "Wake Up Early!", "completed": true },
    { "id": 2, "todo": "Brush Teeth and Floss", "completed": true },
    { "id": 3, "todo": "Sleep 10pm", "completed": true }
  ]
}
```

---

### 🟥 Delete a Todo
**Request:**
```bash
curl -X DELETE "http://localhost:3000/todos?id=1"
```

**Response:**
```json
{
  "statusCode": 200,
  "data": [
    { "id": 2, "todo": "Brush Teeth!", "completed": false },
    { "id": 3, "todo": "Sleep 10pm", "completed": true }
  ]
}
```

---

### 🔍 Search Todo by ID
**Request:**
```bash
curl -X GET "http://localhost:3000/todos/search?id=3"
```

**Response:**
```json
{
  "statusCode": 200,
  "data": { "id": 3, "todo": "Sleep 10pm", "completed": true }
}
```

---

### 🔍 Search Todo by Text
**Request:**
```bash
curl -X GET "http://localhost:3000/todos/search?todo=sleep"
```

**Response:**
```json
{
  "statusCode": 200,
  "data": [
    { "id": 3, "todo": "Sleep 10pm", "completed": true }
  ]
}
```

---

### 📊 Get Todo Stats
**Request:**
```bash
curl -X GET http://localhost:3000/todos/stats
```

**Response:**
```json
{
  "statusCode": 200,
  "data": { "completed": 2, "pending": 1 }
}
```

---

### 🧠 Check Overall Completion
**Request:**
```bash
curl -X GET http://localhost:3000/todos/status
```

**Response:**
```json
{
  "statusCode": 200,
  "data": {
    "allCompleted": false,
    "anyCompleted": true
  }
}
```

---

### ✅ Mark All Todos as Completed
**Request:**
```bash
curl -X PUT http://localhost:3000/todos/completed
```

**Response:**
```json
{
  "statusCode": 200,
  "data": [
    { "id": 1, "todo": "Wake Up Early!", "completed": true },
    { "id": 2, "todo": "Brush Teeth!", "completed": true },
    { "id": 3, "todo": "Sleep 10pm", "completed": true }
  ]
}
```

---

### 🗑️ Delete All Completed Todos
**Request:**
```bash
curl -X DELETE http://localhost:3000/todos/completed
```

**Response:**
```json
{
  "statusCode": 200,
  "data": []
}
```

---

## 🧰 Future Enhancements

- Add **pagination** using `.slice()`  
- Implement **sorting** using `.sort()`  
- Group todos by status using `.reduce()`  
- Add timestamps (`createdAt`, `updatedAt`)  
- Connect to a database (MongoDB or PostgreSQL)  

---

## 👨‍💻 Author
**Zeth Kenneth**  
💡 Practicing REST API design and mastering array methods in JavaScript.
