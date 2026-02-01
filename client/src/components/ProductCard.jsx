import { useNavigate } from "react-router-dom";
import { ShoppingCart, Smartphone } from "lucide-react";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

function ProductCard({ product, onAddToCart, isInCart }) {
  const navigate = useNavigate();

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  const truncate = (text, max = 60) =>
    !text ? "" : text.length <= max ? text : text.slice(0, max) + "...";

  const hasImage =
    product.image_url &&
    (product.image_url.startsWith("data:") ||
      product.image_url.startsWith("http"));

  const stockVariant =
    product.stock > 10 ? "success" : product.stock > 0 ? "warning" : "error";

  return (
    <Card padding={false} hover className="overflow-hidden">
      <div
        className="h-48 sm:h-52 bg-store-bg flex items-center justify-center cursor-pointer transition-opacity hover:opacity-90"
        onClick={() => navigate(`/shop/product/${product.id}`)}
      >
        {hasImage ? (
          <img
            src={product.image_url}
            alt={product.title}
            className="w-full h-full object-contain p-4"
          />
        ) : (
          <Smartphone className="w-16 h-16 text-store-primary opacity-50" />
        )}
      </div>
      <div className="p-5">
        <h3
          className="font-semibold text-store-text line-clamp-2 mb-2 cursor-pointer hover:text-store-primary transition-colors"
          onClick={() => navigate(`/shop/product/${product.id}`)}
        >
          {product.title}
        </h3>
        {product.description && (
          <p className="text-sm text-store-muted line-clamp-2 mb-4 min-h-[2.5rem]">
            {truncate(product.description)}
          </p>
        )}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="text-lg font-bold text-store-primary">
            {formatPrice(product.price)}
          </span>
          <Badge variant={stockVariant}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            className="flex-1"
            onClick={() => navigate(`/shop/product/${product.id}`)}
          >
            Details
          </Button>
          <Button
            variant="primary"
            size="sm"
            className="flex-1"
            disabled={product.stock === 0 || isInCart}
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart className="w-4 h-4" />
            {isInCart ? "In cart" : "Add to cart"}
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default ProductCard;
