import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, getCartTotal, clearCart } from "../utils/cart";
import { ToastContext } from "../App";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { CheckCircle, ArrowLeft } from "lucide-react";

function Checkout() {
  const navigate = useNavigate();
  const showToast = useContext(ToastContext);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const cart = getCart();
  const total = getCartTotal();

  useEffect(() => {
    if (cart.length === 0) navigate("/cart");
  }, [cart.length, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      clearCart();
      setIsSubmitting(false);
      setOrderPlaced(true);
      showToast("Order placed successfully!", "success");
    }, 1500);
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  if (orderPlaced) {
    return (
      <div className="container-store py-16 sm:py-20 flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md w-full p-8 sm:p-10 text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-xl font-bold text-store-text mb-2">
            Order Placed Successfully
          </h2>
          <p className="text-store-muted mb-6">
            Thank you for your order. We'll process it shortly.
          </p>
          <Button variant="primary" size="lg" onClick={() => navigate("/")}>
            Continue Shopping
          </Button>
        </Card>
      </div>
    );
  }

  if (cart.length === 0) return null;

  return (
    <div className="container-store py-8 sm:py-10">
      <button
        type="button"
        onClick={() => navigate("/cart")}
        className="flex items-center gap-2 text-store-muted hover:text-store-primary transition-colors mb-6 text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Cart
      </button>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card>
            <h2 className="text-xl font-semibold text-store-text mb-6">
              Checkout
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Full Name *"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="John Doe"
              />
              <Input
                label="Phone Number *"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="+1 234 567 8900"
              />
              <div>
                <label className="block text-sm font-medium text-store-text mb-1.5">
                  Delivery Address *
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-store-text placeholder-store-muted focus:outline-none focus:ring-2 focus:ring-store-primary/30 focus:border-store-primary transition-all ${
                    errors.address ? "border-red-500" : "border-store-border"
                  }`}
                  placeholder="123 Main St, City, State, ZIP"
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                )}
              </div>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Processing..." : "Place Order"}
              </Button>
            </form>
          </Card>
        </div>

        <div className="md:col-span-1">
          <Card className="sticky top-24">
            <h3 className="text-lg font-semibold text-store-text mb-4">
              Order Summary
            </h3>
            <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-sm text-store-muted"
                >
                  <span className="truncate pr-2">
                    {item.title} ×{item.quantity}
                  </span>
                  <span className="shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-store-border pt-4">
              <div className="flex justify-between font-semibold text-store-text mb-2">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className="text-xs text-store-muted">
                * Demo checkout. No actual order is created.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
