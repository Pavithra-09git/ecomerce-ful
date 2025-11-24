import React from "react";
import { Link } from "react-router-dom";
import { useCategoryProducts } from "../context/CatalogContext";

const CategoryGridSection = ({
  categorySlug,
  title,
  limit = 8,
  showViewAll = true,
}) => {
  const { products, loading, error } = useCategoryProducts(categorySlug);
  const items = limit ? products.slice(0, limit) : products;

  return (
    <section className="container mb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">{title}</h3>
        {showViewAll && (
          <Link to={`/${categorySlug}`} className="btn btn-link text-decoration-none">
            View all
          </Link>
        )}
      </div>

      {loading && <p className="text-muted">Loading {title}...</p>}
      {error && (
        <p className="text-danger">Could not load {title}: {error}</p>
      )}
      {!loading && !items.length && (
        <p className="text-muted">No products available right now.</p>
      )}

      <div className="row g-4">
        {items.map((item) => (
          <div key={item._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/${item.categorySlug}/${item.legacyId}`}
              className="text-decoration-none text-dark"
            >
              <img
                src={item.image}
                alt={item.name}
                className="img-fluid rounded"
                style={{ objectFit: "cover" }}
              />
              <p className="mt-2 mb-1 fw-medium">{item.name}</p>
              <p className="text-muted">₹{item.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGridSection;

