# 🚀 MERN CRUD Boilerplate

A minimal, production-ready MERN stack boilerplate for quick exam/project adaptation.

## 📦 Stack

- **MongoDB** - Database
- **Express.js** - Backend Framework
- **React.js** - Frontend Library (with Vite)
- **Node.js** - Runtime

## 🎯 Features

- ✅ Full CRUD Operations (Create, Read, Update, Delete)
- ✅ RESTful API Design
- ✅ React Hooks & Modern Syntax
- ✅ Responsive UI with CSS
- ✅ Error Handling
- ✅ CORS Enabled
- ✅ Environment Variables
- ✅ Easy to Customize

## 📁 Project Structure

```
mern-blueprint/
├── backend/                 # Node.js + Express API
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── controllers/        # Route controllers
│   ├── config/             # Database config
│   ├── server.js           # Entry point
│   ├── .env.example        # Environment template
│   └── package.json
│
├── frontend/               # React + Vite app
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API calls
│   │   ├── App.jsx        # Main app
│   │   └── main.jsx       # Entry point
│   ├── .env.example       # Environment template
│   └── package.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd mern-blueprint
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/mern_crud
PORT=5000
```

Start backend:
```bash
npm start
```

Backend runs on: `http://localhost:5000`

### 3. Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 🎨 Customization Guide

### Change the Model/Schema

**Backend: `backend/models/Item.js`**

```javascript
// Change field names and types
const itemSchema = new mongoose.Schema({
  title: String,        // Rename: name, studentName, taskTitle
  description: String,  // Rename: details, notes, body
  quantity: Number,     // Rename: price, age, score
  category: String,     // Rename: status, type, priority
  // Add more fields as needed
}, { timestamps: true });
```

### Update Frontend Labels

**Frontend: `frontend/src/components/ItemForm.jsx`**

Change labels, placeholders, and field names to match your model.

### Rename Project

1. Change `"name"` in both `package.json` files
2. Update MongoDB database name in `.env`
3. Rename model file and update imports
4. Update README title

## 📝 API Endpoints

| Method | Endpoint        | Description      |
|--------|----------------|------------------|
| GET    | /api/items     | Get all items    |
| GET    | /api/items/:id | Get single item  |
| POST   | /api/items     | Create new item  |
| PUT    | /api/items/:id | Update item      |
| DELETE | /api/items/:id | Delete item      |

## 🧪 Example Adaptations

### Notes App
- Rename `Item` → `Note`
- Fields: `title`, `content`, `color`

### Task Manager
- Rename `Item` → `Task`
- Fields: `title`, `description`, `status`, `dueDate`

### Student Records
- Rename `Item` → `Student`
- Fields: `name`, `rollNumber`, `grade`, `email`

### Inventory System
- Rename `Item` → `Product`
- Fields: `name`, `sku`, `quantity`, `price`

## 🛠️ Technologies

**Backend:**
- express: ^4.18.2
- mongoose: ^8.0.0
- cors: ^2.8.5
- dotenv: ^16.3.1

**Frontend:**
- react: ^18.2.0
- vite: ^5.0.0
- axios: ^1.6.0

## 📄 License

MIT - Feel free to use for exams, projects, or learning!

## 🤝 Contributing

This is a boilerplate template. Fork and customize as needed!
