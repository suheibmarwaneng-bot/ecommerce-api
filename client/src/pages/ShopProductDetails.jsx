import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPublicProductById } from "../services/api";
import { addToCart, isInCart } from "../utils/cart";
import { ToastContext } from "../App";
import { ArrowLeft, ShoppingCart, Smartphone, CheckCircle } from "lucide-react";
import Skeleton from "../components/ui/Skeleton";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";

function ShopProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useContext(ToastContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getPublicProductById(id);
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

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  const handleAddToCart = () => {
    const result = addToCart(product, quantity);
    if (result.success) showToast("Added to cart", "success");
    else showToast(result.message, "error");
  };

  const hasImage =
    product?.image_url &&
    (product.image_url.startsWith("data:") ||
      product.image_url.startsWith("http"));

  if (loading) {
    return (
      <div className="container-store py-10">
        <Skeleton className="h-6 w-24 mb-6" />
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="h-80 w-full rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-20 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container-store py-16 text-center">
        <Card className="max-w-md mx-auto p-8">
          <p className="text-red-600 mb-4">{error || "Product not found"}</p>
          <Button onClick={() => navigate("/")}>Back to Store</Button>
        </Card>
      </div>
    );
  }

  const stockVariant =
    product.stock > 10 ? "success" : product.stock > 0 ? "warning" : "error";

  return (
    <div className="container-store py-8 sm:py-10">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-store-muted hover:text-store-primary transition-colors mb-6 text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <Card padding={false} className="overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 p-6 sm:p-8">
          <div className="min-h-[280px] bg-store-bg rounded-2xl flex items-center justify-center p-8">
            {hasImage ? (
              <img
                src={product.image_url}
                alt={product.title}
                className="max-h-80 w-full object-contain"
              />
            ) : (
              <Smartphone className="w-24 h-24 text-store-primary opacity-50" />
            )}
          </div>

          <div className="flex flex-col">
            <h1 className="text-2xl font-bold text-store-text mb-2">
              {product.title}
            </h1>
            {product.brand && (
              <p className="text-store-muted text-sm mb-2">
                Brand: {product.brand}
              </p>
            )}
            <p className="text-2xl font-bold text-store-primary mb-4">
              {formatPrice(product.price)}
            </p>
            <p className="text-store-text mb-4 leading-relaxed">
              {product.description || "No description available."}
            </p>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-sm text-store-muted">In stock:</span>
              <Badge variant={stockVariant}>
                {product.stock > 0 ? product.stock : "Out of stock"}
              </Badge>
            </div>

            {product.stock > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-store-text mb-2">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 rounded-xl border border-store-border bg-white flex items-center justify-center text-store-text hover:bg-store-bg transition-colors"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={product.stock}
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10) || 1;
                      setQuantity(Math.min(Math.max(1, val), product.stock));
                    }}
                    className="w-16 text-center py-2 rounded-xl border border-store-border bg-white focus:outline-none focus:ring-2 focus:ring-store-primary/20 focus:border-store-primary"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock, q + 1))
                    }
                    className="w-10 h-10 rounded-xl border border-store-border bg-white flex items-center justify-center text-store-text hover:bg-store-bg transition-colors"
                  >
                    +
                  </button>
                  <span className="text-sm text-store-muted">
                    Max: {product.stock}
                  </span>
                </div>
              </div>
            )}

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              disabled={product.stock === 0 || isInCart(product.id)}
              onClick={handleAddToCart}
            >
              {isInCart(product.id) ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  In cart
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Add to cart
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default ShopProductDetails;
