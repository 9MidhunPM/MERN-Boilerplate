import { useState, useEffect } from 'react';
import './App.css';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';
import { getAllItems, createItem, updateItem, deleteItem } from './services/api';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch all items
  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllItems();
      setItems(response.data);
    } catch (err) {
      setError('Failed to fetch items. Make sure the backend is running.');
      console.error('Error fetching items:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Handle create item
  const handleCreate = async (itemData) => {
    try {
      await createItem(itemData);
      fetchItems();
      setShowForm(false);
      alert('Item created successfully!');
    } catch (err) {
      alert('Failed to create item: ' + err.message);
      console.error('Error creating item:', err);
    }
  };

  // Handle update item
  const handleUpdate = async (id, itemData) => {
    try {
      await updateItem(id, itemData);
      fetchItems();
      setEditingItem(null);
      setShowForm(false);
      alert('Item updated successfully!');
    } catch (err) {
      alert('Failed to update item: ' + err.message);
      console.error('Error updating item:', err);
    }
  };

  // Handle delete item
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteItem(id);
        fetchItems();
        alert('Item deleted successfully!');
      } catch (err) {
        alert('Failed to delete item: ' + err.message);
        console.error('Error deleting item:', err);
      }
    }
  };

  // Handle edit button click
  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  // Handle cancel
  const handleCancel = () => {
    setEditingItem(null);
    setShowForm(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 MERN CRUD App</h1>
        <p>MongoDB + Express + React + Node.js</p>
      </header>

      <main className="app-main">
        <div className="container">
          {/* Action Buttons */}
          <div className="action-bar">
            <button 
              className="btn btn-primary"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? '✕ Close Form' : '+ Add New Item'}
            </button>
            <button 
              className="btn btn-secondary"
              onClick={fetchItems}
            >
              🔄 Refresh
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}

          {/* Form Section */}
          {showForm && (
            <div className="form-container">
              <ItemForm
                item={editingItem}
                onSubmit={editingItem ? handleUpdate : handleCreate}
                onCancel={handleCancel}
              />
            </div>
          )}

          {/* Items List */}
          {loading ? (
            <div className="loading">Loading items...</div>
          ) : (
            <ItemList
              items={items}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Built with ❤️ using MERN Stack</p>
      </footer>
    </div>
  );
}

export default App;
