/**
 * Cart utilities for localStorage management
 */

const CART_KEY = 'ecommerce_cart'

/**
 * Get cart from localStorage
 * @returns {Array} Array of cart items { id, title, price, quantity, stock }
 */
export function getCart() {
  try {
    const cart = localStorage.getItem(CART_KEY)
    return cart ? JSON.parse(cart) : []
  } catch (error) {
    console.error('Error reading cart:', error)
    return []
  }
}

/**
 * Save cart to localStorage
 * @param {Array} cart - Cart items array
 */
function saveCart(cart) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
    // Dispatch custom event for cart updates
    window.dispatchEvent(new CustomEvent('cartUpdated'))
  } catch (error) {
    console.error('Error saving cart:', error)
  }
}

/**
 * Add item to cart or update quantity if exists
 * @param {Object} product - Product object { id, title, price, stock }
 * @param {number} quantity - Quantity to add (default: 1)
 * @returns {Object} { success: boolean, message: string }
 */
export function addToCart(product, quantity = 1) {
  const cart = getCart()
  const existingItem = cart.find(item => item.id === product.id)

  if (existingItem) {
    const newQuantity = existingItem.quantity + quantity
    if (newQuantity > product.stock) {
      return { success: false, message: `Only ${product.stock} items available in stock` }
    }
    existingItem.quantity = newQuantity
  } else {
    if (quantity > product.stock) {
      return { success: false, message: `Only ${product.stock} items available in stock` }
    }
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      stock: product.stock,
      quantity: quantity
    })
  }

  saveCart(cart)
  return { success: true, message: 'Added to cart' }
}

/**
 * Update item quantity in cart
 * @param {number} productId - Product ID
 * @param {number} quantity - New quantity
 * @returns {Object} { success: boolean, message: string }
 */
export function updateCartQuantity(productId, quantity) {
  if (quantity <= 0) {
    return removeFromCart(productId)
  }

  const cart = getCart()
  const item = cart.find(item => item.id === productId)

  if (!item) {
    return { success: false, message: 'Item not found in cart' }
  }

  if (quantity > item.stock) {
    return { success: false, message: `Only ${item.stock} items available in stock` }
  }

  item.quantity = quantity
  saveCart(cart)
  return { success: true, message: 'Cart updated' }
}

/**
 * Remove item from cart
 * @param {number} productId - Product ID
 * @returns {Object} { success: boolean, message: string }
 */
export function removeFromCart(productId) {
  const cart = getCart()
  const filtered = cart.filter(item => item.id !== productId)
  saveCart(filtered)
  return { success: true, message: 'Item removed from cart' }
}

/**
 * Clear entire cart
 */
export function clearCart() {
  saveCart([])
}

/**
 * Get total number of items in cart
 * @returns {number}
 */
export function getCartItemCount() {
  const cart = getCart()
  return cart.reduce((total, item) => total + item.quantity, 0)
}

/**
 * Get cart total price
 * @returns {number}
 */
export function getCartTotal() {
  const cart = getCart()
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
}

/**
 * Check if product is in cart
 * @param {number} productId - Product ID
 * @returns {boolean}
 */
export function isInCart(productId) {
  const cart = getCart()
  return cart.some(item => item.id === productId)
}
