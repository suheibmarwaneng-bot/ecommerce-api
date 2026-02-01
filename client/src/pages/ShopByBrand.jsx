import { useState, useEffect, useContext, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPublicProducts } from "../services/api";
import { addToCart, isInCart } from "../utils/cart";
import { ToastContext } from "../App";
import ProductCard from "../components/ProductCard";
import { SkeletonCard } from "../components/ui/Skeleton";
import Button from "../components/ui/Button";
import { ArrowLeft, Search } from "lucide-react";

function ShopByBrand() {
  const { brandName } = useParams();
  const navigate = useNavigate();
  const showToast = useContext(ToastContext);
  const decodedBrand = brandName ? decodeURIComponent(brandName) : "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const limit = 24;

  const fetchProducts = async (p = 1) => {
    setLoading(true);
    setError(null);
    try {
      const response = await getPublicProducts(p, limit, decodedBrand);
      setProducts(response.data || []);
    } catch (err) {
      setError(err.message);
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (decodedBrand) fetchProducts(1);
  }, [decodedBrand]);

  const filteredAndSorted = useMemo(() => {
    let result = [...products];
    if (searchTerm.trim()) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }
    switch (sortBy) {
      case "price_low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        break;
      default:
        break;
    }
    return result;
  }, [products, searchTerm, sortBy]);

  const handleAddToCart = (product) => {
    const result = addToCart(product, 1);
    if (result.success) showToast("Added to cart", "success");
    else showToast(result.message, "error");
  };

  return (
    <div className="min-h-screen">
      <section className="bg-white border-b border-store-border">
        <div className="container-store py-8">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-store-muted hover:text-store-primary transition-colors mb-4 text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            All brands
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-store-text tracking-tight">
            {decodedBrand}
          </h1>
          <p className="text-store-muted mt-1">{decodedBrand} phones</p>
        </div>
      </section>

      <div className="container-store py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-store-muted" />
            <input
              type="search"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-store-border bg-white text-store-text placeholder-store-muted focus:outline-none focus:ring-2 focus:ring-store-primary/20 focus:border-store-primary transition-all"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-store-border bg-white text-store-text focus:outline-none focus:ring-2 focus:ring-store-primary/20 focus:border-store-primary transition-all min-w-[180px]"
          >
            <option value="newest">Newest</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="max-w-md mx-auto text-center py-16">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
              <p className="text-red-700 mb-4">{error}</p>
              <Button onClick={() => fetchProducts(1)}>Try again</Button>
            </div>
          </div>
        ) : filteredAndSorted.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-16">
            <div className="bg-white rounded-2xl border border-store-border p-12 shadow-card">
              <p className="text-store-muted">
                {searchTerm
                  ? `No results for "${searchTerm}"`
                  : "No phones for this brand"}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSorted.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                isInCart={isInCart(product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ShopByBrand;
