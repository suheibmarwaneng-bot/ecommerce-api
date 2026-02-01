import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, createContext } from "react";
import StoreLayout from "./layouts/StoreLayout";
import AdminLayout from "./layouts/AdminLayout";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Brands from "./pages/Brands";
import Health from "./pages/Health";
import Shop from "./pages/Shop";
import ShopByBrand from "./pages/ShopByBrand";
import ShopProductDetails from "./pages/ShopProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Toast from "./components/Toast";

export const ToastContext = createContext();

function App() {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <ToastContext.Provider value={showToast}>
      <BrowserRouter>
        <div className="app min-h-screen">
          <Routes>
            {/* Customer / Store – separate layout */}
            <Route element={<StoreLayout />}>
              <Route path="/" element={<Shop />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/brand/:brandName" element={<ShopByBrand />} />
              <Route
                path="/shop/product/:id"
                element={<ShopProductDetails />}
              />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Route>

            {/* Admin – separate layout (sidebar + content) */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Products />} />
              <Route path="products/:id" element={<ProductDetails />} />
              <Route path="brands" element={<Brands />} />
              <Route path="health" element={<Health />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </div>
      </BrowserRouter>
    </ToastContext.Provider>
  );
}

export default App;
