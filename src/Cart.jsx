import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  deleteCartItem,
  fetchCartItems,
  updateCartItem,
} from "./services/api";

const Cart = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCart = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchCartItems();
      setItems(
        response.map((row) => ({
          id: row._id,
          product: row.product,
          quantity: row.quantity,
        }))
      );
    } catch (err) {
      console.error("Error fetching cart", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleQuantityChange = async (itemId, quantity) => {
    const qty = quantity < 1 ? 1 : quantity;
    try {
      const updated = await updateCartItem(itemId, { quantity: qty });
      setItems((prev) =>
        prev.map((item) =>
          item.id === itemId ? { ...item, quantity: updated.quantity } : item
        )
      );
      setError(null);
    } catch (err) {
      console.error("Error updating cart item", err);
      setError(err.message);
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await deleteCartItem(itemId);
      setItems((prev) => prev.filter((item) => item.id !== itemId));
      setError(null);
    } catch (err) {
      console.error("Error deleting cart item", err);
      setError(err.message);
    }
  };

  const total = items.reduce((sum, item) => {
    const price = item.product?.price || 0;
    return sum + price * (item.quantity || 1);
  }, 0);

  if (loading) {
    return (
      <section className="container pt-5 mt-5 mb-5">
        <p>Loading cart...</p>
      </section>
    );
  }

  if (!items.length) {
    return (
      <section className="container pt-5 mt-5 mb-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 text-center">
            <h3>Your cart is empty</h3>
            <p className="text-muted">
              Add items from the collection to see them here.
            </p>
            <Link to="/" className="btn btn-dark">
              Continue shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container pt-5 mt-5 mb-5">
      <div className="row">
        <div className="col-lg-8 mb-4">
          <h3 className="mb-4">My Cart</h3>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          <div className="list-group">
            {items.map((item) => (
              <div
                key={item.id}
                className="list-group-item d-flex align-items-center"
              >
                <img
                  src={item.product?.image}
                  alt={item.product?.name}
                  style={{ width: 70, height: 90, objectFit: "cover" }}
                  className="me-3 rounded"
                />
                <div className="flex-grow-1">
                  <Link
                    to={`/product/${item.product?.categorySlug}/${item.product?.legacyId}`}
                    className="text-decoration-none text-dark"
                  >
                    <div className="fw-medium">{item.product?.name}</div>
                  </Link>
                  <div className="text-muted small mb-2">
                    ₹{item.product?.price}
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <label htmlFor={`qty-${item.id}`} className="small mb-0">
                      Qty:
                    </label>
                    <input
                      id={`qty-${item.id}`}
                      type="number"
                      min="1"
                      value={item.quantity || 1}
                      onChange={(e) =>
                        handleQuantityChange(item.id, Number(e.target.value) || 1)
                      }
                      className="form-control"
                      style={{ width: 80 }}
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm ms-2"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Items</span>
                <span>{items.length}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Total</span>
                <strong>₹{total}</strong>
              </div>
              <button type="button" className="btn btn-dark w-100" disabled={!items.length}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;


