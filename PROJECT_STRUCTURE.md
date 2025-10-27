# 📦 Project File Structure

## Complete File Tree

```
mern-blueprint/
│
├── 📄 README.md                          # Main documentation
├── 📄 CUSTOMIZATION.md                   # Detailed customization guide
├── 📄 EXAM_GUIDE.md                      # Quick exam adaptation guide
├── 📄 .gitignore                         # Git ignore rules
├── 🔧 setup.bat                          # Windows setup script
├── 🔧 start-dev.bat                      # Windows dev server launcher
│
├── 📁 backend/                           # Node.js + Express API
│   ├── 📄 package.json                   # Backend dependencies
│   ├── 📄 server.js                      # Express server entry point
│   ├── 📄 .env.example                   # Environment variables template
│   │
│   ├── 📁 models/
│   │   └── 📄 Item.js                    # Mongoose schema/model
│   │
│   ├── 📁 controllers/
│   │   └── 📄 itemController.js          # CRUD logic
│   │
│   └── 📁 routes/
│       └── 📄 itemRoutes.js              # API route definitions
│
└── 📁 frontend/                          # React + Vite app
    ├── 📄 package.json                   # Frontend dependencies
    ├── 📄 vite.config.js                 # Vite configuration
    ├── 📄 index.html                     # HTML template
    ├── 📄 .env.example                   # Environment variables template
    │
    └── 📁 src/
        ├── 📄 main.jsx                   # React entry point
        ├── 📄 App.jsx                    # Main App component
        ├── 📄 App.css                    # Main app styles
        ├── 📄 index.css                  # Global styles
        │
        ├── 📁 components/
        │   ├── 📄 ItemForm.jsx           # Create/Edit form component
        │   ├── 📄 ItemForm.css           # Form styles
        │   ├── 📄 ItemList.jsx           # List/Display component
        │   └── 📄 ItemList.css           # List styles
        │
        └── 📁 services/
            └── 📄 api.js                 # Axios API calls
```

## File Descriptions

### Root Level Files

| File | Purpose |
|------|---------|
| `README.md` | Main project documentation, setup instructions, features |
| `CUSTOMIZATION.md` | In-depth guide for adapting the boilerplate |
| `EXAM_GUIDE.md` | Quick reference for exam/rapid adaptation |
| `.gitignore` | Specifies files Git should ignore |
| `setup.bat` | Automated setup script for Windows |
| `start-dev.bat` | Script to start both servers simultaneously |

### Backend Files

| File | Purpose | Lines |
|------|---------|-------|
| `package.json` | Backend dependencies and scripts | 23 |
| `server.js` | Express server setup, middleware, routes | 52 |
| `.env.example` | Environment variables template | 4 |
| `models/Item.js` | MongoDB schema definition | 42 |
| `controllers/itemController.js` | CRUD operation handlers | 138 |
| `routes/itemRoutes.js` | API endpoint definitions | 20 |

**Total Backend Code**: ~280 lines

### Frontend Files

| File | Purpose | Lines |
|------|---------|-------|
| `package.json` | Frontend dependencies and scripts | 19 |
| `vite.config.js` | Vite dev server configuration | 14 |
| `index.html` | HTML template | 12 |
| `.env.example` | Environment variables template | 2 |
| `main.jsx` | React app initialization | 9 |
| `App.jsx` | Main application logic & state | 115 |
| `App.css` | Main styling and theme | 150 |
| `index.css` | Global CSS imports | 1 |
| `components/ItemForm.jsx` | Form component for create/edit | 143 |
| `components/ItemForm.css` | Form styling | 90 |
| `components/ItemList.jsx` | List display component | 65 |
| `components/ItemList.css` | List and card styling | 155 |
| `services/api.js` | Axios HTTP requests | 38 |

**Total Frontend Code**: ~810 lines

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM (Object Data Modeling)
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Axios** - HTTP client
- **Modern CSS** - Styling with CSS variables

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Fetch all items |
| GET | `/api/items/:id` | Fetch single item |
| POST | `/api/items` | Create new item |
| PUT | `/api/items/:id` | Update existing item |
| DELETE | `/api/items/:id` | Delete item |

## Component Hierarchy

```
App (Main Container)
├── ItemForm (Create/Edit Form)
│   ├── Form fields
│   └── Submit/Cancel buttons
│
└── ItemList (Display Grid)
    └── ItemCard (Individual item)
        ├── Item details
        └── Edit/Delete buttons
```

## State Management

The app uses React's built-in `useState` and `useEffect` hooks:

- `items` - Array of all items
- `loading` - Loading state boolean
- `error` - Error message string
- `editingItem` - Currently editing item object
- `showForm` - Form visibility boolean
- `formData` - Form input values

## Key Features Implemented

✅ Full CRUD operations
✅ Form validation
✅ Error handling
✅ Loading states
✅ Responsive design
✅ Modern UI with animations
✅ RESTful API design
✅ Modular code structure
✅ Environment configuration
✅ Easy customization
✅ Production-ready setup

## Setup Commands

```bash
# Initial setup (run once)
setup.bat

# Start development (both servers)
start-dev.bat

# Or manually:
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Build for Production

```bash
# Frontend build
cd frontend
npm run build
# Output in: frontend/dist/

# Backend (no build needed, runs directly)
cd backend
npm start
```

## Environment Variables Required

**Backend** (`.env`):
```env
MONGODB_URI=mongodb://localhost:27017/mern_crud
PORT=5000
```

**Frontend** (`.env`):
```env
VITE_API_URL=http://localhost:5000/api
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers ✅

## Ports Used

- **Backend**: 5000 (configurable)
- **Frontend**: 3000 (Vite default)
- **MongoDB**: 27017 (default)

## License

MIT - Free to use, modify, and distribute

---

**Total Project Stats**:
- 📁 Folders: 7
- 📄 Files: 24
- 💻 Total Lines of Code: ~1,090
- ⏱️ Setup Time: ~5 minutes
- 🔧 Customization Time: ~10-15 minutes

Built with ❤️ for rapid development and exam preparation!
