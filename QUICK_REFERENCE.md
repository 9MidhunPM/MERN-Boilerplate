# ⚡ QUICK REFERENCE CARD

## 🚀 Getting Started (3 Steps)

```bash
# 1. Setup (run once)
setup.bat

# 2. Create .env files
# Backend: Copy .env.example to .env in backend folder
# Frontend: Copy .env.example to .env in frontend folder

# 3. Start servers
start-dev.bat
```

## 🌐 URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/

## 📂 Files to Modify for Customization

| What to Change | File to Edit | Time |
|----------------|--------------|------|
| Database fields | `backend/models/Item.js` | 3 min |
| Form inputs | `frontend/src/components/ItemForm.jsx` | 4 min |
| Display layout | `frontend/src/components/ItemList.jsx` | 2 min |
| App title | `frontend/src/App.jsx` | 1 min |
| Colors/theme | `frontend/src/App.css` | 2 min |

## 🔧 Common Model Fields

```javascript
// Copy-paste these field templates:

// Text field
fieldName: { type: String, required: true, trim: true },

// Number field
price: { type: Number, required: true, min: 0 },

// Dropdown/Select
category: {
  type: String,
  enum: ['Option1', 'Option2', 'Option3'],
  default: 'Option1'
},

// Boolean/Checkbox
isActive: { type: Boolean, default: true },

// Date
createdDate: { type: Date, default: Date.now },
```

## 🎨 Form Input Types

```jsx
// Text Input
<input type="text" name="title" value={formData.title} onChange={handleChange} />

// Number Input
<input type="number" name="price" value={formData.price} onChange={handleChange} min="0" />

// Dropdown
<select name="category" value={formData.category} onChange={handleChange}>
  <option value="Option1">Option 1</option>
</select>

// Checkbox
<input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />

// Date
<input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} />
```

## 🐛 Debug Checklist

```bash
# Backend not starting?
cd backend
npm install
# Check if .env exists with MONGODB_URI

# Frontend not starting?
cd frontend  
npm install
# Check if .env exists with VITE_API_URL

# MongoDB not connecting?
# Start MongoDB service or check connection string

# CRUD not working?
# Open browser console (F12)
# Check Network tab for API errors
```

## 📋 Testing Checklist

- [ ] Create new item ✅
- [ ] View all items ✅
- [ ] Edit an item ✅
- [ ] Delete an item ✅
- [ ] Validation works ✅
- [ ] No console errors ✅

## ⌨️ Useful Commands

```bash
# Install dependencies
npm install

# Start backend
cd backend && npm start

# Start frontend  
cd frontend && npm run dev

# Build for production
cd frontend && npm run build

# Clear node_modules (if issues)
rmdir /s /q node_modules
npm install
```

## 🎯 10-Minute Exam Adaptation

1. **Read requirements** → Note fields needed (1 min)
2. **Update model** → Add fields in `backend/models/Item.js` (3 min)
3. **Update form** → Add inputs in `ItemForm.jsx` (3 min)
4. **Update display** → Show fields in `ItemList.jsx` (2 min)
5. **Test** → Create, edit, delete (1 min)

## 📚 Documentation Files

- `README.md` - Setup & overview
- `CUSTOMIZATION.md` - Detailed customization
- `EXAM_GUIDE.md` - Exam-specific tips
- `PROJECT_STRUCTURE.md` - File structure
- `ENV_TEMPLATE.txt` - Environment variables

## 🆘 Emergency Contacts (Common Errors)

| Error | Fix |
|-------|-----|
| "Cannot connect to MongoDB" | Start MongoDB service |
| "Port 5000 already in use" | Change PORT in backend/.env |
| "CORS error" | Check frontend .env has correct API URL |
| "Validation failed" | Check required fields in model |
| "Module not found" | Run `npm install` |

## 🎨 Quick UI Color Changes

Edit `frontend/src/App.css`:

```css
:root {
  --primary-color: #3b82f6;     /* Change to your color */
  --success-color: #10b981;     /* Green for success */
  --danger-color: #ef4444;      /* Red for delete */
}
```

## 📊 Project Stats

- **Setup time**: 5 minutes
- **Customization time**: 10-15 minutes
- **Files**: 24 total
- **Lines of code**: ~1,090
- **Technologies**: 6 core (MERN + Axios + Vite)

## 🏆 Success Metrics

✅ Backend starts without errors
✅ Frontend displays correctly
✅ Can create items
✅ Can view items list
✅ Can edit items
✅ Can delete items
✅ Form validation works
✅ UI is responsive

---

**Pro Tip**: Print this card and keep it handy during exams! 📄

Built with ❤️ for quick MERN development
