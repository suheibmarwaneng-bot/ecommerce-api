import { useState, useEffect } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, Search } from "lucide-react";
import { getCartItemCount } from "../utils/cart";

function StoreLayout() {
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const updateCartCount = () => setCartCount(getCartItemCount());
    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);
    return () => window.removeEventListener("cartUpdated", updateCartCount);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-store-bg">
      <header className="sticky top-0 z-40 bg-white border-b border-store-border shadow-soft">
        <div className="container-store">
          <div className="flex items-center justify-between h-16 gap-4">
            <NavLink
              to="/"
              className="flex items-center gap-2 text-xl font-bold text-store-primary hover:text-store-primary-hover transition-colors shrink-0"
            >
              <span className="text-2xl">📱</span>
              Mobile Store
            </NavLink>

            <form
              onSubmit={handleSearchSubmit}
              className="hidden sm:flex flex-1 max-w-md mx-4"
            >
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-store-muted" />
                <input
                  type="search"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-store-border bg-store-bg text-store-text placeholder-store-muted focus:outline-none focus:ring-2 focus:ring-store-primary/20 focus:border-store-primary transition-all"
                />
              </div>
            </form>

            <nav className="flex items-center gap-1 shrink-0">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-store-primary/10 text-store-primary"
                      : "text-store-muted hover:bg-store-bg hover:text-store-text"
                  }`
                }
              >
                Store
              </NavLink>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-store-primary/10 text-store-primary"
                      : "text-store-muted hover:bg-store-bg hover:text-store-text"
                  }`
                }
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[1.25rem] h-5 px-1 flex items-center justify-center bg-red-500 text-white text-xs font-semibold rounded-full">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </NavLink>
            </nav>
          </div>
        </div>
      </header>

      <main className="min-h-[calc(100vh-4rem)]">
        <Outlet />
      </main>
    </div>
  );
}

export default StoreLayout;
