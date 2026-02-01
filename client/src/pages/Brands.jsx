import { useState, useEffect, useContext } from "react";
import {
  getBrands,
  createBrand,
  updateBrand,
  deleteBrand,
} from "../services/api";
import { compressImageToDataUrl } from "../utils/imageCompress";
import ConfirmModal from "../components/ConfirmModal";
import Spinner from "../components/Spinner";
import { ToastContext } from "../App";
import "../styles/products.css";
import "../styles/modal.css";

function Brands() {
  const showToast = useContext(ToastContext);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editModal, setEditModal] = useState({ isOpen: false, brand: null });
  const [addModal, setAddModal] = useState(false);
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    brand: null,
  });
  const [formData, setFormData] = useState({
    name: "",
    logo_url: "",
    is_active: true,
  });
  const logoIsDataUrl = formData.logo_url?.startsWith?.("data:");
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const fetchBrands = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getBrands();
      setBrands(response.data || []);
    } catch (err) {
      setError(err.message);
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const setLogoFromFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 500, 0.85);
      setFormData((prev) => ({ ...prev, logo_url: dataUrl }));
    } catch (err) {
      showToast(err.message || "Failed to process image", "error");
    }
  };

  const openAdd = () => {
    setFormData({ name: "", logo_url: "", is_active: true });
    setFormErrors({});
    setAddModal(true);
  };

  const openEdit = (brand) => {
    setFormData({
      name: brand.name || "",
      logo_url: brand.logo_url || "",
      is_active: brand.is_active ?? true,
    });
    setFormErrors({});
    setEditModal({ isOpen: true, brand });
  };

  const closeAdd = () => setAddModal(false);
  const closeEdit = () => setEditModal({ isOpen: false, brand: null });

  const validate = () => {
    const err = {};
    if (!formData.name || !formData.name.trim())
      err.name = "Brand name is required";
    setFormErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await createBrand({
        name: formData.name.trim(),
        logo_url: (formData.logo_url && formData.logo_url.trim()) || null,
        is_active: formData.is_active,
      });
      showToast("Brand created successfully!", "success");
      closeAdd();
      fetchBrands();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await updateBrand(editModal.brand.id, {
        name: formData.name.trim(),
        logo_url: (formData.logo_url && formData.logo_url.trim()) || null,
        is_active: formData.is_active,
      });
      showToast("Brand updated successfully!", "success");
      closeEdit();
      fetchBrands();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const openDeleteConfirm = (brand) => setConfirmModal({ isOpen: true, brand });
  const closeConfirm = () => setConfirmModal({ isOpen: false, brand: null });

  const handleConfirmDelete = async () => {
    try {
      await deleteBrand(confirmModal.brand.id);
      showToast("Brand deleted successfully!", "success");
      closeConfirm();
      fetchBrands();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>🏷️ Brands Management</h1>
        <button className="btn btn-primary" onClick={openAdd}>
          ➕ Add Brand
        </button>
      </div>

      {loading ? (
        <div className="loading-container">
          <Spinner size="large" />
          <p>Loading brands...</p>
        </div>
      ) : error ? (
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button className="btn btn-primary" onClick={fetchBrands}>
            Retry
          </button>
        </div>
      ) : brands.length === 0 ? (
        <div className="empty-state">
          <p>No brands yet</p>
          <button className="btn btn-primary" onClick={openAdd}>
            Add Your First Brand
          </button>
        </div>
      ) : (
        <div className="table-container">
          <table className="product-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Logo</th>
                <th>Name</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {brands.map((brand) => (
                <tr key={brand.id}>
                  <td className="cell-id">#{brand.id}</td>
                  <td>
                    {brand.logo_url ? (
                      <img src={brand.logo_url} alt="" className="brand-logo" />
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="cell-title">{brand.name}</td>
                  <td>
                    <span
                      className={`status-badge ${brand.is_active ? "active" : "inactive"}`}
                    >
                      {brand.is_active ? "✅ Active" : "⛔ Inactive"}
                    </span>
                  </td>
                  <td className="cell-actions">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => openEdit(brand)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => openDeleteConfirm(brand)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Brand Modal */}
      {addModal && (
        <div className="modal-overlay" onClick={closeAdd}>
          <div
            className="modal modal-form"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>➕ Add Brand</h2>
              <button className="modal-close-btn" onClick={closeAdd}>
                ×
              </button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label htmlFor="add-name">Name *</label>
                  <input
                    id="add-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }));
                      setFormErrors({});
                    }}
                    className={formErrors.name ? "input-error" : ""}
                    placeholder="Brand name"
                  />
                  {formErrors.name && (
                    <span className="error-text">{formErrors.name}</span>
                  )}
                </div>
                <div className="form-group">
                  <label>Brand logo</label>
                  <div className="image-upload-wrap">
                    <label className="image-file-label">
                      <input
                        type="file"
                        accept="image/*"
                        className="image-file-input"
                        onChange={(e) => {
                          setLogoFromFile(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                      <span>Upload image</span>
                    </label>
                    <input
                      id="add-logo"
                      type="url"
                      value={logoIsDataUrl ? "" : formData.logo_url}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          logo_url: e.target.value,
                        }))
                      }
                      placeholder="Or paste image URL"
                      className="image-url-fallback"
                    />
                    {formData.logo_url && (
                      <div className="image-preview-wrap">
                        <img
                          src={formData.logo_url}
                          alt="Logo preview"
                          className="image-preview"
                        />
                        <button
                          type="button"
                          className="image-preview-remove"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, logo_url: "" }))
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
                      checked={formData.is_active}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          is_active: e.target.checked,
                        }))
                      }
                    />
                    <span>Active</span>
                  </label>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeAdd}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? "Saving..." : "Create Brand"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Brand Modal */}
      {editModal.isOpen && (
        <div className="modal-overlay" onClick={closeEdit}>
          <div
            className="modal modal-form"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>✏️ Edit Brand</h2>
              <button className="modal-close-btn" onClick={closeEdit}>
                ×
              </button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label htmlFor="edit-name">Name *</label>
                  <input
                    id="edit-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }));
                      setFormErrors({});
                    }}
                    className={formErrors.name ? "input-error" : ""}
                    placeholder="Brand name"
                  />
                  {formErrors.name && (
                    <span className="error-text">{formErrors.name}</span>
                  )}
                </div>
                <div className="form-group">
                  <label>Brand logo</label>
                  <div className="image-upload-wrap">
                    <label className="image-file-label">
                      <input
                        type="file"
                        accept="image/*"
                        className="image-file-input"
                        onChange={(e) => {
                          setLogoFromFile(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                      />
                      <span>Upload image</span>
                    </label>
                    <input
                      id="edit-logo"
                      type="url"
                      value={logoIsDataUrl ? "" : formData.logo_url}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          logo_url: e.target.value,
                        }))
                      }
                      placeholder="Or paste image URL"
                      className="image-url-fallback"
                    />
                    {formData.logo_url && (
                      <div className="image-preview-wrap">
                        <img
                          src={formData.logo_url}
                          alt="Logo preview"
                          className="image-preview"
                        />
                        <button
                          type="button"
                          className="image-preview-remove"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, logo_url: "" }))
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
                      checked={formData.is_active}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          is_active: e.target.checked,
                        }))
                      }
                    />
                    <span>Active</span>
                  </label>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeEdit}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? "Saving..." : "Update Brand"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Delete Brand"
        message={`Are you sure you want to delete "${confirmModal.brand?.name}"? This will deactivate the brand.`}
        onConfirm={handleConfirmDelete}
        onCancel={closeConfirm}
      />
    </div>
  );
}

export default Brands;
