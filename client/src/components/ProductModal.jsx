import { useState, useEffect } from "react";
import { getBrands } from "../services/api";
import "../styles/modal.css";

function ProductModal({ isOpen, mode, product, onSave, onClose }) {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    stock: "",
    description: "",
    brand: "",
    image_url: "",
    is_active: true,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [brands, setBrands] = useState([]);
  const [brandsLoading, setBrandsLoading] = useState(false);

  useEffect(() => {
    if (mode === "edit" && product) {
      setFormData({
        title: product.title || "",
        price: product.price?.toString() || "",
        stock: product.stock?.toString() || "",
        description: product.description || "",
        brand: product.brand || "",
        image_url: product.image_url || "",
        is_active: product.is_active ?? true,
      });
    } else if (mode === "add") {
      setFormData({
        title: "",
        price: "",
        stock: "",
        description: "",
        brand: "",
        image_url: "",
        is_active: true,
      });
    }
    setErrors({});
  }, [mode, product, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    setBrandsLoading(true);
    getBrands()
      .then((res) => {
        if (!cancelled && res.data) setBrands(res.data);
      })
      .catch(() => {
        if (!cancelled) setBrands([]);
      })
      .finally(() => {
        if (!cancelled) setBrandsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const validate = () => {
    const newErrors = {};

    // Title validation - required and not empty
    if (!formData.title || formData.title.trim() === "") {
      newErrors.title = "Title is required";
    }

    // Price validation - must be a number > 0
    const price = parseFloat(formData.price);
    if (formData.price === "" || isNaN(price)) {
      newErrors.price = "Price is required and must be a number";
    } else if (price <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    // Stock validation - must be an integer >= 0
    const stock = parseInt(formData.stock, 10);
    if (formData.stock === "" || isNaN(stock)) {
      newErrors.stock = "Stock is required and must be a number";
    } else if (stock < 0) {
      newErrors.stock = "Stock must be 0 or greater";
    } else if (!Number.isInteger(Number(formData.stock))) {
      newErrors.stock = "Stock must be a whole number";
    }

    // Brand is required - product must belong to a brand
    if (!formData.brand || formData.brand.trim() === "") {
      newErrors.brand = "Please select a brand";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    const dataToSend = {
      title: formData.title.trim(),
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock, 10),
      description: formData.description.trim() || null,
      is_active: formData.is_active,
      brand: formData.brand.trim(),
      image_url: formData.image_url.trim() || null,
    };

    try {
      await onSave(dataToSend);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-form" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{mode === "add" ? "➕ Add New Product" : "✏️ Edit Product"}</h2>
          <button className="modal-close-btn" onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={errors.title ? "input-error" : ""}
                placeholder="Enter product title"
              />
              {errors.title && (
                <span className="error-text">{errors.title}</span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price">Price *</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className={errors.price ? "input-error" : ""}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                />
                {errors.price && (
                  <span className="error-text">{errors.price}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="stock">Stock *</label>
                <input
                  type="number"
                  id="stock"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className={errors.stock ? "input-error" : ""}
                  placeholder="0"
                  step="1"
                  min="0"
                />
                {errors.stock && (
                  <span className="error-text">{errors.stock}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter product description (optional)"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label htmlFor="brand">Brand *</label>
              <select
                id="brand"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className={errors.brand ? "input-error" : ""}
                disabled={brandsLoading}
              >
                <option value="">Select a brand</option>
                {mode === "edit" &&
                  formData.brand &&
                  !brands.some((b) => b.name === formData.brand) && (
                    <option value={formData.brand}>{formData.brand}</option>
                  )}
                {brands
                  .filter((b) => b.is_active !== false)
                  .map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
              </select>
              {brandsLoading && (
                <span className="text-sm text-gray-500">Loading brands...</span>
              )}
              {!brandsLoading &&
                brands.filter((b) => b.is_active !== false).length === 0 && (
                  <span className="text-sm text-amber-600">
                    No brands yet. Add brands first from Admin → Brands.
                  </span>
                )}
              {errors.brand && (
                <span className="error-text">{errors.brand}</span>
              )}
            </div>

            <div className="form-group">
              <label>Product image</label>
              <div className="image-upload-wrap">
                <input
                  type="file"
                  accept="image/*"
                  id="image_file"
                  className="image-file-input"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                      setFormData((prev) => ({
                        ...prev,
                        image_url: reader.result,
                      }));
                    };
                    reader.readAsDataURL(file);
                    e.target.value = "";
                  }}
                />
                <label htmlFor="image_file" className="image-file-label">
                  Upload from device
                </label>
                <input
                  type="url"
                  name="image_url"
                  value={
                    formData.image_url?.startsWith("data:")
                      ? ""
                      : formData.image_url
                  }
                  onChange={handleChange}
                  placeholder="Or paste image URL (optional)"
                  className="image-url-fallback"
                />
                {formData.image_url && (
                  <div className="image-preview-wrap">
                    <img
                      src={formData.image_url}
                      alt="Preview"
                      className="image-preview"
                    />
                    <button
                      type="button"
                      className="image-preview-remove"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, image_url: "" }))
                      }
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="is_active"
                  checked={formData.is_active}
                  onChange={handleChange}
                />
                <span>Active Product</span>
              </label>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Saving..."
                : mode === "add"
                  ? "Create Product"
                  : "Update Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductModal;
