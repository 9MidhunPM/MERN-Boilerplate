# 📝 CUSTOMIZATION GUIDE

This guide will help you quickly adapt this boilerplate for your specific project needs.

## 🎯 Quick Customization Examples

### Example 1: Notes App

#### Backend Changes

**1. Rename Model (`backend/models/Item.js` → `backend/models/Note.js`)**

```javascript
const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true
    },
    color: {
      type: String,
      enum: ['yellow', 'blue', 'green', 'pink', 'purple'],
      default: 'yellow'
    },
    isPinned: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
```

**2. Update Controller (`backend/controllers/itemController.js` → `backend/controllers/noteController.js`)**

- Change `const Item = require('../models/Item');` to `const Note = require('../models/Note');`
- Replace all `Item` references with `Note`

**3. Update Routes (`backend/routes/itemRoutes.js` → `backend/routes/noteRoutes.js`)**

- Update imports from controller

**4. Update `server.js`**

```javascript
const noteRoutes = require('./routes/noteRoutes');
app.use('/api/notes', noteRoutes);
```

#### Frontend Changes

**1. Update API Service (`frontend/src/services/api.js`)**

- Change all `/items` to `/notes`

**2. Rename Components**
- `ItemForm.jsx` → `NoteForm.jsx`
- `ItemList.jsx` → `NoteList.jsx`

**3. Update Form Fields in `NoteForm.jsx`**

```jsx
const [formData, setFormData] = useState({
  title: '',
  content: '',
  color: 'yellow',
  isPinned: false
});

// Update JSX fields accordingly
```

**4. Update `App.jsx`**
- Import new components
- Change state variable names from `items` to `notes`
- Update API function calls

---

### Example 2: Task Manager

#### Backend Model (`backend/models/Task.js`)

```javascript
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      trim: true
    },
    status: {
      type: String,
      enum: ['todo', 'in-progress', 'completed'],
      default: 'todo'
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    dueDate: {
      type: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);
```

Follow similar steps as Notes App example.

---

### Example 3: Student Records System

#### Backend Model (`backend/models/Student.js`)

```javascript
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    rollNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    grade: {
      type: String,
      required: true
    },
    marks: {
      type: Number,
      min: 0,
      max: 100
    },
    attendance: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
```

---

## 🔧 Step-by-Step Customization Process

### 1. Plan Your Model

Decide on:
- Entity name (e.g., Note, Task, Product)
- Fields needed
- Data types and validations
- Any enum values

### 2. Backend Updates (in order)

1. **Update Model** (`backend/models/YourModel.js`)
   - Define schema
   - Add validations
   - Export model

2. **Update Controller** (`backend/controllers/yourController.js`)
   - Import new model
   - Replace model references

3. **Update Routes** (`backend/routes/yourRoutes.js`)
   - Update route paths
   - Import correct controller

4. **Update server.js**
   - Import new routes
   - Update API path

### 3. Frontend Updates (in order)

1. **Update API Service** (`frontend/src/services/api.js`)
   - Change endpoint URLs

2. **Update Form Component** (`frontend/src/components/YourForm.jsx`)
   - Update form fields
   - Update initial state
   - Update labels and placeholders

3. **Update List Component** (`frontend/src/components/YourList.jsx`)
   - Update display fields
   - Adjust card layout if needed

4. **Update App.jsx**
   - Import new components
   - Rename state variables
   - Update function names

### 4. Environment Variables

**Backend `.env`**
```env
MONGODB_URI=mongodb://localhost:27017/your_db_name
PORT=5000
```

**Frontend `.env`**
```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Update package.json Names

**Backend `package.json`**
```json
{
  "name": "your-project-backend",
  ...
}
```

**Frontend `package.json`**
```json
{
  "name": "your-project-frontend",
  ...
}
```

---

## 🎨 UI Customization

### Change Colors

Edit CSS variables in `frontend/src/App.css`:

```css
:root {
  --primary-color: #3b82f6;      /* Change primary color */
  --primary-dark: #2563eb;       /* Change primary dark shade */
  --success-color: #10b981;      /* Change success color */
  --danger-color: #ef4444;       /* Change danger color */
  /* ... more variables */
}
```

### Change App Title

**In `frontend/src/App.jsx`:**
```jsx
<h1>🚀 Your App Name</h1>
<p>Your tagline here</p>
```

**In `frontend/index.html`:**
```html
<title>Your App Name</title>
```

---

## 🗄️ Common MongoDB Field Types

```javascript
// String
fieldName: String
fieldName: { type: String, required: true, trim: true }

// Number
fieldName: Number
fieldName: { type: Number, min: 0, max: 100 }

// Boolean
fieldName: Boolean
fieldName: { type: Boolean, default: false }

// Date
fieldName: Date
fieldName: { type: Date, default: Date.now }

// Enum (predefined values)
fieldName: {
  type: String,
  enum: ['option1', 'option2', 'option3'],
  default: 'option1'
}

// Array
tags: [String]
items: [{ type: mongoose.Schema.Types.ObjectId, ref: 'OtherModel' }]
```

---

## ✅ Validation Examples

```javascript
{
  // Required field
  name: { type: String, required: [true, 'Name is required'] },
  
  // Min/Max length
  title: { type: String, minlength: 3, maxlength: 100 },
  
  // Min/Max value (numbers)
  age: { type: Number, min: 18, max: 100 },
  
  // Unique field
  email: { type: String, unique: true },
  
  // Lowercase/Uppercase
  email: { type: String, lowercase: true },
  name: { type: String, uppercase: true },
  
  // Trim whitespace
  username: { type: String, trim: true },
  
  // Custom validator
  age: {
    type: Number,
    validate: {
      validator: function(v) {
        return v >= 18;
      },
      message: 'Age must be 18 or older'
    }
  }
}
```

---

## 🚀 Quick Adaptation Checklist

- [ ] Rename model file and update schema
- [ ] Update controller imports and references
- [ ] Update route file and paths
- [ ] Update server.js route registration
- [ ] Update frontend API service endpoints
- [ ] Update form component fields
- [ ] Update list component display
- [ ] Update App.jsx state and functions
- [ ] Rename variables throughout
- [ ] Update UI labels and text
- [ ] Change app title
- [ ] Update database name in .env
- [ ] Test all CRUD operations

---

## 📚 Additional Tips

1. **Keep Backups**: Before major changes, commit to git or create a copy
2. **Test Incrementally**: Test after each major change
3. **Console Logs**: Use console.log() to debug issues
4. **Check Network Tab**: Inspect API calls in browser DevTools
5. **Read Error Messages**: They usually point to the exact issue

---

## 🆘 Common Issues

### Backend won't start
- Check MongoDB is running
- Verify .env file exists with correct values
- Run `npm install` in backend folder

### Frontend won't connect to backend
- Verify backend is running on correct port
- Check .env file in frontend
- Check CORS is enabled in backend

### Data not saving
- Check MongoDB connection
- Verify model schema matches data being sent
- Check validation errors in console

---

Good luck with your project! 🎉
