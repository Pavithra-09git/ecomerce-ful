import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteWishlistItem, fetchWishlist } from "./services/api";

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadWishlist = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchWishlist();
      setItems(
        response.map((row) => ({
          id: row._id,
          product: row.product,
        }))
      );
      setError(null);
    } catch (err) {
      console.error("Error loading wishlist", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const handleRemove = async (id) => {
    try {
      await deleteWishlistItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      setError(null);
    } catch (err) {
      console.error("Error removing wishlist item", err);
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <section className="container pt-5 mt-5 mb-5">
        <p>Loading wishlist...</p>
      </section>
    );
  }

  if (!items.length) {
    return (
      <section className="container pt-5 mt-5 mb-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 text-center">
            <h3>Your wishlist is empty</h3>
            <p className="text-muted">
              Start exploring our collection and add your favourite pieces here.
            </p>
            <Link to="/" className="btn btn-dark">
              Browse products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container pt-5 mt-5 mb-5">
      <h3 className="mb-4">My Wishlist</h3>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      <div className="row g-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3"
          >
            <div className="card h-100 border-0 shadow-sm">
              <Link
                to={`/product/${item.product?.categorySlug}/${item.product?.legacyId}`}
                className="text-decoration-none text-dark"
              >
                <img
                  src={item.product?.image}
                  alt={item.product?.name}
                  className="card-img-top"
                />
                <div className="card-body">
                  <p className="card-title fw-medium mb-1">{item.product?.name}</p>
                  <p className="card-text text-muted mb-2">
                    ₹{item.product?.price}
                  </p>
                </div>
              </Link>
              <div className="card-footer bg-white border-0 pt-0">
                <button
                  type="button"
                  className="btn btn-outline-secondary w-100"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Wishlist;


