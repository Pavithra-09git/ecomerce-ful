import React from "react";
import { useCategoryProducts } from "../context/CatalogContext";
import { Link } from "react-router-dom";

const CategoryPage = ({ categorySlug, title }) => {
  const { products, loading, error } = useCategoryProducts(categorySlug);

  return (
    <section className="container pt-5 mt-5 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <p className="text-uppercase text-muted small mb-2">Collection</p>
          <h2 className="mb-0">{title}</h2>
        </div>
        <Link to="/explore" className="btn btn-outline-dark">
          Explore all
        </Link>
      </div>

      {loading && <p className="text-muted">Loading products...</p>}
      {error && <p className="text-danger">Could not load products: {error}</p>}
      {!loading && !products.length && (
        <p className="text-muted">Nothing to show just yet.</p>
      )}

      <div className="row g-4">
        {products.map((product) => (
          <div key={product._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card border-0 shadow-sm h-100">
              <Link
                to={`/product/${product.categorySlug}/${product.legacyId}`}
                className="text-decoration-none text-dark"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                />
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="text-muted mb-0">₹{product.price}</p>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryPage;

