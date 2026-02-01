// API Base URL - uses environment variable or defaults to empty (Vite proxy)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

/**
 * Generic fetch wrapper with error handling
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;

  const defaultHeaders = {
    "Content-Type": "application/json",
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      const errorMessage =
        data.message || data.error || `HTTP Error: ${response.status}`;
      throw new Error(errorMessage);
    }

    return data;
  } catch (error) {
    if (error.name === "TypeError" && error.message === "Failed to fetch") {
      throw new Error(
        "Unable to connect to the server. Please make sure the backend is running.",
      );
    }
    throw error;
  }
}

// ==================== Admin Products API ====================

/**
 * Get all products with pagination (Admin)
 * Backend returns: { success, page, limit, count, data }
 */
export async function getProducts(page = 1, limit = 10) {
  return apiRequest(`/api/products?page=${page}&limit=${limit}`);
}

/**
 * Get a single product by ID (Admin)
 */
export async function getProductById(id) {
  return apiRequest(`/api/products/${id}`);
}

/**
 * Create a new product
 * Body: title, description?, price, stock, is_active?, brand?, image_url?
 */
export async function createProduct(productData) {
  return apiRequest("/api/products", {
    method: "POST",
    body: JSON.stringify(productData),
  });
}

/**
 * Update an existing product
 * Body: title?, description?, price?, stock?, is_active?
 */
export async function updateProduct(id, productData) {
  return apiRequest(`/api/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(productData),
  });
}

/**
 * Delete a product (soft delete - sets is_active to false)
 */
export async function deleteProduct(id) {
  return apiRequest(`/api/products/${id}`, {
    method: "DELETE",
  });
}

// ==================== Public Products API ====================

/**
 * Get public products (customer-facing)
 * @param {number} page
 * @param {number} limit
 * @param {string} [brand] - optional brand name to filter (e.g. "Apple", "Samsung")
 */
export async function getPublicProducts(page = 1, limit = 12, brand = "") {
  const params = new URLSearchParams({ page, limit });
  if (brand && brand.trim()) params.set("brand", brand.trim());
  return apiRequest(`/api/public/products?${params}`);
}

/**
 * Get a single public product by ID
 */
export async function getPublicProductById(id) {
  return apiRequest(`/api/public/products/${id}`);
}

// ==================== Admin Brands API ====================

/**
 * Get all brands (Admin)
 */
export async function getBrands() {
  return apiRequest("/api/brands");
}

/**
 * Create a brand
 * Body: name, logo_url?, is_active?
 */
export async function createBrand(brandData) {
  return apiRequest("/api/brands", {
    method: "POST",
    body: JSON.stringify(brandData),
  });
}

/**
 * Update a brand
 */
export async function updateBrand(id, brandData) {
  return apiRequest(`/api/brands/${id}`, {
    method: "PUT",
    body: JSON.stringify(brandData),
  });
}

/**
 * Delete a brand (soft delete)
 */
export async function deleteBrand(id) {
  return apiRequest(`/api/brands/${id}`, {
    method: "DELETE",
  });
}

// ==================== Public Brands API ====================

/**
 * Get public brands (active only)
 */
export async function getPublicBrands() {
  return apiRequest("/api/public/brands");
}

// ==================== Health API ====================

export async function checkHealth() {
  return apiRequest("/api/health");
}

export async function checkDatabase() {
  return apiRequest("/api/db-check");
}
