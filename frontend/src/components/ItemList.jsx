import './ItemList.css';

function ItemList({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>📦 No items yet</h3>
        <p>Click "Add New Item" to create your first item</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      <h2>📋 Items List ({items.length})</h2>
      <div className="items-grid">
        {items.map((item) => (
          <div key={item._id} className="item-card">
            <div className="item-header">
              <h3>{item.title}</h3>
              <span className={`badge ${item.isActive ? 'active' : 'inactive'}`}>
                {item.isActive ? '✓ Active' : '✕ Inactive'}
              </span>
            </div>
            
            <p className="item-description">{item.description}</p>
            
            <div className="item-details">
              <div className="detail-item">
                <span className="label">Quantity:</span>
                <span className="value">{item.quantity}</span>
              </div>
              <div className="detail-item">
                <span className="label">Category:</span>
                <span className="value category-badge">{item.category}</span>
              </div>
            </div>

            <div className="item-meta">
              <small>Created: {new Date(item.createdAt).toLocaleDateString()}</small>
            </div>

            <div className="item-actions">
              <button 
                className="btn btn-edit"
                onClick={() => onEdit(item)}
              >
                ✏️ Edit
              </button>
              <button 
                className="btn btn-delete"
                onClick={() => onDelete(item._id)}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemList;
