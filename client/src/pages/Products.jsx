import { useState, useEffect, useContext, useMemo } from "react";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/api";
import ProductTable from "../components/ProductTable";
import ProductModal from "../components/ProductModal";
import ConfirmModal from "../components/ConfirmModal";
import Spinner from "../components/Spinner";
import { ToastContext } from "../App";
import "../styles/products.css";

function Products() {
  const showToast = useContext(ToastContext);

  // Data state
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [limit, setLimit] = useState(10);

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Sort state
  const [sortBy, setSortBy] = useState("default");

  // Modal state
  const [productModal, setProductModal] = useState({
    isOpen: false,
    mode: "add",
    product: null,
  });
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    product: null,
  });

  // Fetch products
  const fetchProducts = async (page = 1, itemsLimit = limit) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getProducts(page, itemsLimit);
      // Backend returns products in "data" field
      const productsList = response.data || [];
      setProducts(productsList);
      setTotalCount(response.count || 0);
      setCurrentPage(response.page || 1);
    } catch (err) {
      setError(err.message);
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(currentPage, limit);
  }, [currentPage, limit]);

  // Apply search and sort
  const processedProducts = useMemo(() => {
    let result = [...products];

    // Apply search filter
    if (searchTerm.trim() !== "") {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "stock_asc":
        result.sort((a, b) => a.stock - b.stock);
        break;
      case "stock_desc":
        result.sort((a, b) => b.stock - a.stock);
        break;
      case "title_asc":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "title_desc":
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }

    return result;
  }, [products, searchTerm, sortBy]);

  // Calculate stats
  const stats = useMemo(() => {
    const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);
    return {
      totalProducts: totalCount,
      totalStock,
      currentPageCount: products.length,
    };
  }, [products, totalCount]);

  // Calculate total pages
  const totalPages = Math.ceil(totalCount / limit);

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      setSearchTerm(""); // Clear search when changing pages
    }
  };

  // Handle limit change
  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setCurrentPage(1); // Reset to first page when changing limit
  };

  // Open add modal
  const handleAddClick = () => {
    setProductModal({ isOpen: true, mode: "add", product: null });
  };

  // Open edit modal
  const handleEditClick = (product) => {
    setProductModal({ isOpen: true, mode: "edit", product });
  };

  // Close product modal
  const closeProductModal = () => {
    setProductModal({ isOpen: false, mode: "add", product: null });
  };

  // Save product (create or update)
  const handleSaveProduct = async (productData) => {
    try {
      if (productModal.mode === "add") {
        await createProduct(productData);
        showToast("Product created successfully!", "success");
      } else {
        await updateProduct(productModal.product.id, productData);
        showToast("Product updated successfully!", "success");
      }
      closeProductModal();
      fetchProducts(currentPage, limit);
    } catch (err) {
      showToast(err.message, "error");
      throw err; // Re-throw to keep modal open
    }
  };

  // Open delete confirmation
  const handleDeleteClick = (product) => {
    setConfirmModal({ isOpen: true, product });
  };

  // Close delete confirmation
  const closeConfirmModal = () => {
    setConfirmModal({ isOpen: false, product: null });
  };

  // Confirm delete
  const handleConfirmDelete = async () => {
    try {
      await deleteProduct(confirmModal.product.id);
      showToast("Product deleted successfully!", "success");
      closeConfirmModal();
      fetchProducts(currentPage, limit);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  // Render pagination buttons
  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          className={`page-btn ${i === currentPage ? "active" : ""}`}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </button>,
      );
    }

    return (
      <div className="pagination-wrapper">
        <div className="pagination">
          <button
            className="page-btn nav-btn"
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            title="First page"
          >
            <span className="icon">⟨⟨</span>
          </button>
          <button
            className="page-btn nav-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            title="Previous page"
          >
            <span className="icon">⟨</span> Prev
          </button>

          <div className="page-numbers">{pages}</div>

          <button
            className="page-btn nav-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
            title="Next page"
          >
            Next <span className="icon">⟩</span>
          </button>
          <button
            className="page-btn nav-btn"
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages || totalPages === 0}
            title="Last page"
          >
            <span className="icon">⟩⟩</span>
          </button>
        </div>

        <div className="pagination-info">
          <span>
            Page {currentPage} of {totalPages || 1}
          </span>
          <span className="separator">|</span>
          <span>{totalCount} total items</span>
        </div>
      </div>
    );
  };

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>📦 Products Management</h1>
        <button className="btn btn-primary" onClick={handleAddClick}>
          <span className="btn-icon">➕</span> Add Product
        </button>
      </div>

      {/* Stat Cards */}
      <div className="stat-cards">
        <div className="stat-card">
          <div className="stat-icon stat-icon-products">
            <span className="text-2xl">📦</span>
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Products</span>
            <span className="stat-value">{stats.totalProducts}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-stock">
            <span className="text-2xl">📊</span>
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Stock</span>
            <span className="stat-value">
              {stats.totalStock.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-icon-page">
            <span className="text-2xl">📄</span>
          </div>
          <div className="stat-content">
            <span className="stat-label">Current Page Count</span>
            <span className="stat-value">{stats.currentPageCount}</span>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-box">
            <span className="search-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                ×
              </button>
            )}
          </div>
        </div>

        <div className="toolbar-right">
          <div className="select-wrapper">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="default">Default</option>
              <option value="title_asc">Title (A-Z)</option>
              <option value="title_desc">Title (Z-A)</option>
              <option value="price_asc">Price (Low to High)</option>
              <option value="price_desc">Price (High to Low)</option>
              <option value="stock_asc">Stock (Low to High)</option>
              <option value="stock_desc">Stock (High to Low)</option>
            </select>
          </div>

          <div className="select-wrapper">
            <label>Show:</label>
            <select
              value={limit}
              onChange={(e) => handleLimitChange(Number(e.target.value))}
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
      </div>

      {/* Search info */}
      {searchTerm && (
        <div className="search-info">
          Showing {processedProducts.length} of {products.length} products
          matching "{searchTerm}"
        </div>
      )}

      {loading ? (
        <div className="loading-container">
          <Spinner size="large" />
          <p>Loading products...</p>
        </div>
      ) : error ? (
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button
            className="btn btn-primary"
            onClick={() => fetchProducts(currentPage, limit)}
          >
            Retry
          </button>
        </div>
      ) : processedProducts.length === 0 ? (
        <div className="empty-state">
          {searchTerm ? (
            <>
              <div className="empty-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                  <path d="M8 11h6" />
                </svg>
              </div>
              <p>No products found matching "{searchTerm}"</p>
              <button
                className="btn btn-secondary"
                onClick={() => setSearchTerm("")}
              >
                Clear Search
              </button>
            </>
          ) : (
            <>
              <div className="empty-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <p>No products yet</p>
              <button className="btn btn-primary" onClick={handleAddClick}>
                <span className="btn-icon">+</span> Add Your First Product
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          <ProductTable
            products={processedProducts}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
          {!searchTerm && renderPagination()}
        </>
      )}

      <ProductModal
        isOpen={productModal.isOpen}
        mode={productModal.mode}
        product={productModal.product}
        onSave={handleSaveProduct}
        onClose={closeProductModal}
      />

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Delete Product"
        message={`Are you sure you want to delete "${confirmModal.product?.title}"? This action will deactivate the product.`}
        onConfirm={handleConfirmDelete}
        onCancel={closeConfirmModal}
      />
    </div>
  );
}

export default Products;
