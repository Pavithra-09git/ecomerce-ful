import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { useCatalog } from "./context/CatalogContext";

const Explore = () => {
  const { products, loading, error } = useCatalog();
  const sampleProducts = useMemo(() => {
    if (!products.length) return [];
    const buckets = {};
    products.forEach((item) => {
      const key = item.categorySlug;
      if (!buckets[key]) buckets[key] = [];
      if (buckets[key].length < 3) {
        buckets[key].push(item);
      }
    });
    return Object.values(buckets)
      .flat()
      .slice(0, 16);
  }, [products]);

  return (
    <section className="container pt-5 mt-5 mb-5">
      <div className="text-center mb-5">
        <p className="text-muted mb-1">Discover the latest edits</p>
        <h2 className="fw-bold">Explore More Styles</h2>
        <p className="text-muted">
          A curated mix of crops, dresses, tees, co-ords, and more from LoomAura
        </p>
      </div>

      {loading && <p className="text-muted text-center">Loading styles...</p>}
      {error && (
        <p className="text-danger text-center">
          Failed to load explore grid: {error}
        </p>
      )}

      <div className="row g-4">
        {sampleProducts.map((item) => (
          <div
            key={item._id}
            className="col-12 col-sm-6 col-md-4 col-lg-3"
          >
            <div className="card h-100 border-0 shadow-sm">
              <Link
                to={`/product/${item.categorySlug}/${item.legacyId}`}
                className="text-decoration-none text-dark"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top"
                  style={{ height: 260, objectFit: "cover" }}
                />
                <div className="card-body">
                  <p className="card-title fw-medium mb-1">{item.name}</p>
                  <p className="card-text text-muted">₹{item.price}</p>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Explore;


