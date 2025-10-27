import { useState, useEffect } from 'react';
import './ItemForm.css';

function ItemForm({ item, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    quantity: 0,
    category: 'Other',
    isActive: true
  });

  // Populate form when editing
  useEffect(() => {
    if (item) {
      setFormData({
        title: item.title || '',
        description: item.description || '',
        quantity: item.quantity || 0,
        category: item.category || 'Other',
        isActive: item.isActive !== undefined ? item.isActive : true
      });
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (item) {
      onSubmit(item._id, formData);
    } else {
      onSubmit(formData);
    }
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      quantity: 0,
      category: 'Other',
      isActive: true
    });
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h2>{item ? '✏️ Edit Item' : '➕ Create New Item'}</h2>
      
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter title"
          required
          maxLength={100}
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter description"
          rows="4"
          required
          maxLength={500}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="quantity">Quantity *</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="Electronics">Electronics</option>
            <option value="Books">Books</option>
            <option value="Clothing">Clothing</option>
            <option value="Food">Food</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="form-group checkbox-group">
        <label>
          <input
            type="checkbox"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
          />
          <span>Active</span>
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {item ? '💾 Update' : '➕ Create'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          ✕ Cancel
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
