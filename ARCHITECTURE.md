# 🏗️ MERN CRUD ARCHITECTURE

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                            │
│                     http://localhost:3000                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP Requests
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    FRONTEND (React + Vite)                      │
│                                                                  │
│  ┌──────────────┐    ┌──────────────┐    ┌─────────────┐      │
│  │   App.jsx    │───▶│  ItemForm    │    │  ItemList   │      │
│  │ (Main Logic) │    │  Component   │    │  Component  │      │
│  └──────┬───────┘    └──────────────┘    └─────────────┘      │
│         │                                                        │
│         │                                                        │
│  ┌──────▼───────────────────────────────────────────┐          │
│  │         API Service (Axios)                      │          │
│  │  - getAllItems()                                 │          │
│  │  - getItemById(id)                               │          │
│  │  - createItem(data)                              │          │
│  │  - updateItem(id, data)                          │          │
│  │  - deleteItem(id)                                │          │
│  └──────────────────────┬───────────────────────────┘          │
└─────────────────────────┼──────────────────────────────────────┘
                          │
                          │ HTTP: GET, POST, PUT, DELETE
                          │ http://localhost:5000/api/items
                          │
┌─────────────────────────▼──────────────────────────────────────┐
│                  BACKEND (Node.js + Express)                    │
│                    http://localhost:5000                        │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐   │
│  │                    server.js                           │   │
│  │  - Express App Setup                                   │   │
│  │  - Middleware (CORS, JSON Parser)                      │   │
│  │  - MongoDB Connection                                  │   │
│  │  - Route Registration                                  │   │
│  └────────────────────┬───────────────────────────────────┘   │
│                       │                                         │
│  ┌────────────────────▼───────────────────────────────────┐   │
│  │              Routes (itemRoutes.js)                    │   │
│  │  GET    /api/items      → getAllItems                  │   │
│  │  GET    /api/items/:id  → getItemById                  │   │
│  │  POST   /api/items      → createItem                   │   │
│  │  PUT    /api/items/:id  → updateItem                   │   │
│  │  DELETE /api/items/:id  → deleteItem                   │   │
│  └────────────────────┬───────────────────────────────────┘   │
│                       │                                         │
│  ┌────────────────────▼───────────────────────────────────┐   │
│  │          Controllers (itemController.js)               │   │
│  │  - Business Logic                                      │   │
│  │  - Request Handling                                    │   │
│  │  - Response Formatting                                 │   │
│  │  - Error Handling                                      │   │
│  └────────────────────┬───────────────────────────────────┘   │
│                       │                                         │
│  ┌────────────────────▼───────────────────────────────────┐   │
│  │             Models (Item.js)                           │   │
│  │  - Mongoose Schema                                     │   │
│  │  - Field Validation                                    │   │
│  │  - Data Types                                          │   │
│  │  - Timestamps                                          │   │
│  └────────────────────┬───────────────────────────────────┘   │
└─────────────────────────┼──────────────────────────────────────┘
                          │
                          │ Mongoose ODM
                          │ mongodb://localhost:27017
                          │
┌─────────────────────────▼──────────────────────────────────────┐
│                    DATABASE (MongoDB)                           │
│                  mongodb://localhost:27017/mern_crud            │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                 Items Collection                          │ │
│  │                                                            │ │
│  │  Document 1: {                                             │ │
│  │    _id: ObjectId,                                          │ │
│  │    title: "Sample Item",                                   │ │
│  │    description: "Description here",                        │ │
│  │    quantity: 10,                                           │ │
│  │    category: "Electronics",                                │ │
│  │    isActive: true,                                         │ │
│  │    createdAt: ISODate,                                     │ │
│  │    updatedAt: ISODate                                      │ │
│  │  }                                                         │ │
│  │                                                            │ │
│  │  Document 2: { ... }                                       │ │
│  │  Document 3: { ... }                                       │ │
│  └──────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

---

## Request Flow Diagram

### CREATE (POST) Flow

```
User fills form → Click "Create"
    │
    ▼
[ItemForm.jsx] formData collected
    │
    ▼
[App.jsx] handleCreate(formData)
    │
    ▼
[api.js] POST /api/items with data
    │
    ▼ HTTP Request
[server.js] Receives request
    │
    ▼
[itemRoutes.js] Routes to POST handler
    │
    ▼
[itemController.js] createItem()
    │
    ▼
[Item.js Model] Validates data
    │
    ▼
[MongoDB] Saves document
    │
    ▼
[Response] { success: true, data: newItem }
    │
    ▼ HTTP Response
[App.jsx] Refresh items list
    │
    ▼
[ItemList.jsx] Display updated list
    │
    ▼
User sees new item
```

---

### READ (GET) Flow

```
Page loads / User clicks "Refresh"
    │
    ▼
[App.jsx] fetchItems()
    │
    ▼
[api.js] GET /api/items
    │
    ▼ HTTP Request
[server.js] Receives request
    │
    ▼
[itemRoutes.js] Routes to GET handler
    │
    ▼
[itemController.js] getAllItems()
    │
    ▼
[MongoDB] Query: Item.find()
    │
    ▼
[Response] { success: true, data: [items] }
    │
    ▼ HTTP Response
[App.jsx] setItems(response.data)
    │
    ▼
[ItemList.jsx] Maps and displays items
    │
    ▼
User sees all items
```

---

### UPDATE (PUT) Flow

```
User clicks "Edit" → Modifies form → Click "Update"
    │
    ▼
[ItemList.jsx] onEdit(item) called
    │
    ▼
[App.jsx] setEditingItem(item)
    │
    ▼
[ItemForm.jsx] Form populated with item data
    │
    ▼
User modifies fields
    │
    ▼
[ItemForm.jsx] formData collected
    │
    ▼
[App.jsx] handleUpdate(id, formData)
    │
    ▼
[api.js] PUT /api/items/:id with data
    │
    ▼ HTTP Request
[server.js] Receives request with ID
    │
    ▼
[itemRoutes.js] Routes to PUT handler
    │
    ▼
[itemController.js] updateItem(id, data)
    │
    ▼
[MongoDB] findByIdAndUpdate(id, data)
    │
    ▼
[Response] { success: true, data: updatedItem }
    │
    ▼ HTTP Response
[App.jsx] Refresh items list
    │
    ▼
[ItemList.jsx] Display updated list
    │
    ▼
User sees updated item
```

---

### DELETE Flow

```
User clicks "Delete" → Confirms
    │
    ▼
[ItemList.jsx] onDelete(id) called
    │
    ▼
Confirmation dialog appears
    │
    ▼
User confirms deletion
    │
    ▼
[App.jsx] handleDelete(id)
    │
    ▼
[api.js] DELETE /api/items/:id
    │
    ▼ HTTP Request
[server.js] Receives request with ID
    │
    ▼
[itemRoutes.js] Routes to DELETE handler
    │
    ▼
[itemController.js] deleteItem(id)
    │
    ▼
[MongoDB] findByIdAndDelete(id)
    │
    ▼
[Response] { success: true, message: "Deleted" }
    │
    ▼ HTTP Response
[App.jsx] Refresh items list
    │
    ▼
[ItemList.jsx] Display updated list
    │
    ▼
Item removed from view
```

---

## Component Hierarchy

```
App
├── Header
│   ├── Title
│   └── Description
│
├── Main Container
│   ├── Action Bar
│   │   ├── Add Button
│   │   └── Refresh Button
│   │
│   ├── Error Message (conditional)
│   │
│   ├── Form Container (conditional)
│   │   └── ItemForm
│   │       ├── Title Input
│   │       ├── Description Textarea
│   │       ├── Quantity Input
│   │       ├── Category Select
│   │       ├── IsActive Checkbox
│   │       └── Action Buttons
│   │           ├── Submit Button
│   │           └── Cancel Button
│   │
│   └── ItemList
│       ├── List Header
│       └── Items Grid
│           ├── ItemCard 1
│           │   ├── Title
│           │   ├── Description
│           │   ├── Details
│           │   ├── Metadata
│           │   └── Actions
│           │       ├── Edit Button
│           │       └── Delete Button
│           │
│           ├── ItemCard 2
│           └── ItemCard N
│
└── Footer
```

---

## State Management Flow

```
┌──────────────────────────────────────┐
│           App Component              │
│                                       │
│  State:                               │
│  ┌─────────────────────────────────┐ │
│  │ items: []                       │ │
│  │ loading: false                  │ │
│  │ error: null                     │ │
│  │ editingItem: null               │ │
│  │ showForm: false                 │ │
│  └─────────────────────────────────┘ │
│                                       │
│  Effects:                             │
│  ┌─────────────────────────────────┐ │
│  │ useEffect(() => {                │ │
│  │   fetchItems();                  │ │
│  │ }, []);                          │ │
│  └─────────────────────────────────┘ │
│                                       │
│  Handlers:                            │
│  ├─ handleCreate(data)               │
│  ├─ handleUpdate(id, data)           │
│  ├─ handleDelete(id)                 │
│  ├─ handleEdit(item)                 │
│  └─ handleCancel()                   │
└──────────────────────────────────────┘
         │              │
         │              │
    ┌────▼────┐    ┌───▼────┐
    │ItemForm │    │ItemList│
    └─────────┘    └────────┘
```

---

## File Dependencies

```
server.js
├── requires express
├── requires mongoose
├── requires cors
├── requires dotenv
├── requires ./routes/itemRoutes
│   └── itemRoutes.js
│       └── requires ./controllers/itemController
│           └── itemController.js
│               └── requires ./models/Item
│                   └── Item.js
│                       └── requires mongoose
└── connects to MongoDB
```

```
main.jsx
└── renders App.jsx
    ├── imports ItemForm.jsx
    │   └── imports ItemForm.css
    │
    ├── imports ItemList.jsx
    │   └── imports ItemList.css
    │
    ├── imports ./services/api.js
    │   └── imports axios
    │
    └── imports App.css
```

---

## API Endpoints Summary

```
┌────────┬──────────────────┬──────────────────┬─────────────────┐
│ Method │ Endpoint         │ Controller       │ Description     │
├────────┼──────────────────┼──────────────────┼─────────────────┤
│ GET    │ /api/items       │ getAllItems      │ Get all items   │
│ GET    │ /api/items/:id   │ getItemById      │ Get one item    │
│ POST   │ /api/items       │ createItem       │ Create item     │
│ PUT    │ /api/items/:id   │ updateItem       │ Update item     │
│ DELETE │ /api/items/:id   │ deleteItem       │ Delete item     │
└────────┴──────────────────┴──────────────────┴─────────────────┘
```

---

## Data Flow Example

### Creating a New Item:

```
1. USER INPUT
   Form Data: {
     title: "Laptop",
     description: "Gaming laptop",
     quantity: 5,
     category: "Electronics",
     isActive: true
   }

2. FRONTEND PROCESSING
   ItemForm → App → API Service

3. HTTP REQUEST
   POST http://localhost:5000/api/items
   Body: { title, description, quantity, category, isActive }

4. BACKEND PROCESSING
   server.js → itemRoutes → itemController → Item Model

5. DATABASE OPERATION
   MongoDB: Insert document into 'items' collection
   Returns: {
     _id: "507f1f77bcf86cd799439011",
     title: "Laptop",
     description: "Gaming laptop",
     quantity: 5,
     category: "Electronics",
     isActive: true,
     createdAt: "2025-10-25T10:30:00.000Z",
     updatedAt: "2025-10-25T10:30:00.000Z"
   }

6. HTTP RESPONSE
   Status: 201 Created
   Body: {
     success: true,
     message: "Item created successfully",
     data: { ...item }
   }

7. FRONTEND UPDATE
   Refresh items list → Display new item
```

---

## Technology Stack Layers

```
┌─────────────────────────────────────┐
│         PRESENTATION LAYER          │
│                                     │
│   React Components + CSS            │
│   - App.jsx                         │
│   - ItemForm.jsx                    │
│   - ItemList.jsx                    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│          SERVICE LAYER              │
│                                     │
│   API Service (Axios)               │
│   - HTTP requests                   │
│   - Response handling               │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│         APPLICATION LAYER           │
│                                     │
│   Express.js Server                 │
│   - Routes                          │
│   - Controllers                     │
│   - Middleware                      │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│          DATA ACCESS LAYER          │
│                                     │
│   Mongoose ODM                      │
│   - Models                          │
│   - Schemas                         │
│   - Validation                      │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│           DATABASE LAYER            │
│                                     │
│   MongoDB                           │
│   - Collections                     │
│   - Documents                       │
└─────────────────────────────────────┘
```

---

This architecture provides:
✅ Clear separation of concerns
✅ Scalable structure
✅ Easy to maintain
✅ Simple to understand
✅ Quick to modify

