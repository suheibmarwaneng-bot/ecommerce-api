import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  getCart,
  updateCartQuantity,
  removeFromCart,
  getCartTotal,
} from "../utils/cart";
import { ToastContext } from "../App";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

function Cart() {
  const navigate = useNavigate();
  const showToast = useContext(ToastContext);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const loadCart = () => {
    setCart(getCart());
    setTotal(getCartTotal());
  };

  useEffect(() => {
    loadCart();
    const handleCartUpdate = () => loadCart();
    window.addEventListener("cartUpdated", handleCartUpdate);
    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, []);

  const handleQuantityChange = (productId, newQuantity) => {
    const result = updateCartQuantity(productId, newQuantity);
    if (result.success) {
      loadCart();
      showToast("Cart updated", "success");
    } else {
      showToast(result.message, "error");
    }
  };

  const handleRemove = (productId) => {
    removeFromCart(productId);
    loadCart();
    showToast("Item removed from cart", "success");
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  if (cart.length === 0) {
    return (
      <div className="container-store py-16 sm:py-20">
        <div className="max-w-md mx-auto text-center">
          <Card className="p-12">
            <ShoppingCart className="w-20 h-20 text-store-muted mx-auto mb-4 opacity-60" />
            <h2 className="text-xl font-semibold text-store-text mb-2">
              Your cart is empty
            </h2>
            <p className="text-store-muted mb-6">
              Start shopping to add items to your cart.
            </p>
            <Button variant="primary" size="lg" onClick={() => navigate("/")}>
              Go Shopping
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="container-store py-8 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-store-text">
          Shopping Cart
        </h1>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-store-muted hover:text-store-primary transition-colors text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <Card key={item.id} padding className="flex gap-4 sm:gap-6">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-store-bg flex items-center justify-center shrink-0 overflow-hidden">
                {item.image_url &&
                (item.image_url.startsWith("data:") ||
                  item.image_url.startsWith("http")) ? (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <ShoppingCart className="w-10 h-10 text-store-primary opacity-50" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-store-text truncate mb-1">
                  {item.title}
                </h3>
                <p className="text-store-primary font-bold mb-3">
                  {formatPrice(item.price)}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity - 1)
                      }
                      className="w-8 h-8 rounded-lg border border-store-border bg-white flex items-center justify-center text-store-text hover:bg-store-bg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleQuantityChange(item.id, item.quantity + 1)
                      }
                      disabled={item.quantity >= (item.stock ?? 999)}
                      className="w-8 h-8 rounded-lg border border-store-border bg-white flex items-center justify-center text-store-text hover:bg-store-bg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-store-muted text-sm">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    className="ml-auto p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                    aria-label="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <h2 className="text-lg font-semibold text-store-text mb-4">
              Order Summary
            </h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-store-muted text-sm">
                <span>Subtotal ({itemCount} items)</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-store-muted text-sm">
                <span>Shipping</span>
                <span className="text-emerald-600">Free</span>
              </div>
              <div className="border-t border-store-border pt-3 flex justify-between font-semibold text-store-text">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Cart;
