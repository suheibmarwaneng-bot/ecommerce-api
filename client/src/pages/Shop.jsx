import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPublicBrands } from "../services/api";
import { getBrandLogoUrl } from "../utils/brandLogos";
import { SkeletonBrand } from "../components/ui/Skeleton";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { Smartphone, ChevronRight } from "lucide-react";

function Shop() {
  const navigate = useNavigate();
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchBrands = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getPublicBrands();
        if (!cancelled) setBrands(response.data || []);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchBrands();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleBrandClick = (brand) => {
    navigate(`/shop/brand/${encodeURIComponent(brand.name)}`);
  };

  return (
    <div className="min-h-screen">
      <section className="bg-white border-b border-store-border">
        <div className="container-store py-12 sm:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-store-primary mb-2">
            Browse by brand
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-store-text tracking-tight mb-2">
            Mobile Store
          </h1>
          <p className="text-store-muted max-w-xl mx-auto">
            Pick a brand and explore the latest phones
          </p>
        </div>
      </section>

      <div className="container-store py-10 sm:py-14">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonBrand key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="max-w-md mx-auto text-center py-16">
            <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
              <p className="text-red-700 mb-4">{error}</p>
              <Button onClick={() => window.location.reload()}>
                Try again
              </Button>
            </div>
          </div>
        ) : brands.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-16">
            <div className="bg-white rounded-2xl border border-store-border p-12 shadow-card">
              <Smartphone className="w-16 h-16 text-store-muted mx-auto mb-4 opacity-60" />
              <h2 className="text-xl font-semibold text-store-text mb-2">
                No brands yet
              </h2>
              <p className="text-store-muted mb-6">
                Check back later for brands and products.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
            {brands.map((brand) => (
              <Card
                key={brand.id}
                hover
                padding
                className="cursor-pointer text-center"
                onClick={() => handleBrandClick(brand)}
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 rounded-xl bg-store-bg flex items-center justify-center overflow-hidden">
                  {getBrandLogoUrl(brand) ? (
                    <img
                      src={getBrandLogoUrl(brand)}
                      alt={brand.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Smartphone className="w-8 h-8 text-store-primary opacity-60" />
                  )}
                </div>
                <span className="font-semibold text-store-text block mb-2">
                  {brand.name}
                </span>
                <ChevronRight className="w-5 h-5 text-store-primary mx-auto" />
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Shop;
