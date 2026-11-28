import { useEffect, useRef, useState } from "react";
import ProductCard from "../components/ProductCard";
import HeroBanner from "../components/HeroBanner";
import useDebounce from "../hooks/useDebounce";
import { fetchCategories, fetchProducts } from "../api";
import { IconCash, IconFilter, IconSearch, IconShield, IconTruck } from "../components/Icons";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const catalogRef = useRef(null);

  // The API is called only after the user stops typing for 500ms.
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");
    fetchProducts({ q: debouncedSearch.trim(), category })
      .then((data) => !ignore && setProducts(data))
      .catch((e) => !ignore && setError(e.message))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [debouncedSearch, category]);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="products-page">
      <HeroBanner onExplore={scrollToCatalog} />

      <div className="trust-strip">
        <div className="trust-item">
          <IconTruck />
          <div>
            <strong>Express Dispatch</strong>
            <span>Tracked doorstep delivery</span>
          </div>
        </div>
        <div className="trust-item">
          <IconCash />
          <div>
            <strong>Cash on Delivery</strong>
            <span>Pay comfortably at home</span>
          </div>
        </div>
        <div className="trust-item">
          <IconShield />
          <div>
            <strong>Quality Assured</strong>
            <span>Curated &amp; verified goods</span>
          </div>
        </div>
      </div>

      <div className="catalog-head" ref={catalogRef}>
        <div>
          <span className="section-kicker">Curated Selection</span>
          <h2>{category ? category.replace(/-/g, " ") : "All Products"}</h2>
        </div>

        <div className="filters">
          <div className="input-icon-wrap">
            <IconSearch size={16} />
            <input
              type="search"
              placeholder="Search catalogue..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="select-icon-wrap">
            <IconFilter size={15} />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c.replace(/-/g, " ")}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <div className="grid">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="card skeleton-card" aria-hidden="true">
              <div className="skeleton skeleton-img" />
              <div className="card-body">
                <div className="skeleton skeleton-line short" />
                <div className="skeleton skeleton-line" />
                <div className="skeleton skeleton-line medium" />
              </div>
            </div>
          ))}
        </div>
      ) : !error && products.length === 0 ? (
        <div className="empty-state">
          <IconSearch size={36} />
          <h3>No matching items found</h3>
          <p className="muted">Try adjusting your search term or selecting another category.</p>
          {(search || category) && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setSearch("");
                setCategory("");
              }}
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}