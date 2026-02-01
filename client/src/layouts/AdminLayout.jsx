import { useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Package, Tag, Heart, Store } from "lucide-react";

const DEFAULT_TITLE = "Mobile Store";

function AdminLayout() {
  useEffect(() => {
    document.title = "Dashboard";
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, []);

  return (
    <div className="min-h-screen bg-store-bg">
      <header className="sticky top-0 z-40 bg-white border-b border-store-border shadow-soft">
        <div className="container-store">
          <div className="flex items-center justify-between h-16 gap-4">
            <NavLink
              to="/admin"
              className="flex items-center gap-2 text-lg font-bold text-store-primary hover:text-store-primary-hover transition-colors shrink-0"
            >
              <span className="text-xl">📱</span>
              Mobile Store · Admin
            </NavLink>
            <nav className="flex items-center gap-1 shrink-0">
              <NavLink
                to="/admin"
                end
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-store-primary/10 text-store-primary"
                      : "text-store-muted hover:bg-store-bg hover:text-store-text"
                  }`
                }
              >
                <Package className="w-4 h-4" />
                Products
              </NavLink>
              <NavLink
                to="/admin/brands"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-store-primary/10 text-store-primary"
                      : "text-store-muted hover:bg-store-bg hover:text-store-text"
                  }`
                }
              >
                <Tag className="w-4 h-4" />
                Brands
              </NavLink>
              <NavLink
                to="/admin/health"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-store-primary/10 text-store-primary"
                      : "text-store-muted hover:bg-store-bg hover:text-store-text"
                  }`
                }
              >
                <Heart className="w-4 h-4" />
                Health
              </NavLink>
              <NavLink
                to="/"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-store-muted hover:bg-store-bg hover:text-store-text transition-all"
              >
                <Store className="w-4 h-4" />
                View Store
              </NavLink>
            </nav>
          </div>
        </div>
      </header>
      <main className="container-store py-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
