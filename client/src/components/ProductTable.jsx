import { useNavigate } from 'react-router-dom'
import '../styles/table.css'

function ProductTable({ products, onEdit, onDelete }) {
  const navigate = useNavigate()

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  const truncateText = (text, maxLength = 50) => {
    if (!text) return '-'
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text
  }

  return (
    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th className="th-id">ID</th>
            <th className="th-title">Title</th>
            <th className="th-price">Price</th>
            <th className="th-stock">Stock</th>
            <th className="th-status">Status</th>
            <th className="th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td className="cell-id">#{product.id}</td>
              <td className="cell-title">
                <span 
                  className="product-link"
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  {truncateText(product.title, 40)}
                </span>
              </td>
              <td className="cell-price">{formatPrice(product.price)}</td>
              <td className="cell-stock">
                <span className={`stock-badge ${product.stock <= 5 ? 'stock-low' : product.stock <= 20 ? 'stock-medium' : 'stock-high'}`}>
                  {product.stock}
                </span>
              </td>
              <td className="cell-status">
                <span className={`status-badge ${product.is_active ? 'active' : 'inactive'}`}>
                <span className="status-dot"></span>
                {product.is_active ? '✅ Active' : '⛔ Inactive'}
              </span>
              </td>
              <td className="cell-actions">
                <div className="action-buttons">
                  <button 
                    className="action-btn view-btn"
                    onClick={() => navigate(`/admin/products/${product.id}`)}
                    title="View details"
                  >
                    <span className="text-base">👁️</span>
                    <span className="action-label">View</span>
                  </button>
                  <button 
                    className="action-btn edit-btn"
                    onClick={() => onEdit(product)}
                    title="Edit product"
                  >
                    <span className="text-base">✏️</span>
                    <span className="action-label">Edit</span>
                  </button>
                  <button 
                    className="action-btn delete-btn"
                    onClick={() => onDelete(product)}
                    title="Delete product"
                  >
                    <span className="text-base">🗑️</span>
                    <span className="action-label">Delete</span>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Cards View */}
      <div className="product-cards">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="card-header">
              <div className="card-title-row">
                <span className="card-id">#{product.id}</span>
                <span className={`status-badge ${product.is_active ? 'active' : 'inactive'}`}>
                <span className="status-dot"></span>
                {product.is_active ? '✅ Active' : '⛔ Inactive'}
              </span>
              </div>
              <h3 
                className="product-link"
                onClick={() => navigate(`/products/${product.id}`)}
              >
                {product.title}
              </h3>
            </div>
            <div className="card-body">
              <div className="card-info">
                <span className="label">Price</span>
                <span className="value price">{formatPrice(product.price)}</span>
              </div>
              <div className="card-info">
                <span className="label">Stock</span>
                <span className={`value stock-badge ${product.stock <= 5 ? 'stock-low' : product.stock <= 20 ? 'stock-medium' : 'stock-high'}`}>
                  {product.stock}
                </span>
              </div>
            </div>
            <div className="card-actions">
              <button 
                className="action-btn view-btn"
                onClick={() => navigate(`/products/${product.id}`)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                View
              </button>
              <button 
                className="action-btn edit-btn"
                onClick={() => onEdit(product)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
                Edit
              </button>
              <button 
                className="action-btn delete-btn"
                onClick={() => onDelete(product)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3,6 5,6 21,6"/>
                  <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                </svg>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductTable
