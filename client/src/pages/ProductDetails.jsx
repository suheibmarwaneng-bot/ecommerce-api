import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/api";
import Spinner from "../components/Spinner";
import { ToastContext } from "../App";
import "../styles/product-details.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useContext(ToastContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getProductById(id);
        // get by id returns { success: true, data: {...} }
        setProduct(response.data);
      } catch (err) {
        setError(err.message);
        showToast(err.message, "error");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, showToast]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="product-details-page">
        <div className="loading-container">
          <Spinner size="large" />
          <p>Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-details-page">
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-details-page">
        <div className="error-container">
          <p>Product not found</p>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details-page">
      <button className="btn btn-back" onClick={() => navigate("/admin")}>
        ← Back to Products 📦
      </button>

      <div className="product-details-card">
        <div className="product-header">
          <h1>{product.title}</h1>
          <span
            className={`status-badge ${product.is_active ? "active" : "inactive"}`}
          >
            {product.is_active ? "✅ Active" : "⛔ Inactive"}
          </span>
        </div>

        {product.image_url && (
          <div className="product-image-section">
            <img
              src={product.image_url}
              alt={product.title}
              className="product-detail-image"
            />
          </div>
        )}

        <div className="product-info-grid">
          <div className="info-item">
            <span className="label">Product ID</span>
            <span className="value">#{product.id}</span>
          </div>
          <div className="info-item">
            <span className="label">Price</span>
            <span className="value price">{formatPrice(product.price)}</span>
          </div>
          <div className="info-item">
            <span className="label">Stock</span>
            <span className={`value ${product.stock <= 5 ? "stock-low" : ""}`}>
              {product.stock} units
              {product.stock <= 5 && product.stock > 0 && (
                <span className="low-stock-warning"> (Low Stock)</span>
              )}
              {product.stock === 0 && (
                <span className="out-of-stock"> (Out of Stock)</span>
              )}
            </span>
          </div>
          {product.brand && (
            <div className="info-item">
              <span className="label">Brand</span>
              <span className="value">{product.brand}</span>
            </div>
          )}
          <div className="info-item">
            <span className="label">Status</span>
            <span className="value">
              {product.is_active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>

        <div className="product-description">
          <h3>Description</h3>
          <p>{product.description || "No description available."}</p>
        </div>

        <div className="product-timestamps">
          <div className="timestamp-item">
            <span className="label">Created</span>
            <span className="value">{formatDate(product.created_at)}</span>
          </div>
          {product.updated_at && (
            <div className="timestamp-item">
              <span className="label">Last Updated</span>
              <span className="value">{formatDate(product.updated_at)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
