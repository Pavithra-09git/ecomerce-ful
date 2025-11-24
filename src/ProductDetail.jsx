import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  addCartItem,
  addWishlistItem,
  fetchProductByCategory,
} from "./services/api";
import { useCatalog } from "./context/CatalogContext";

const ProductDetail = () => {
  const { category, id } = useParams();
  const legacyId = Number(id);
  const isLegacyIdValid = Number.isFinite(legacyId);
  const { productsByCategory } = useCatalog();
  const cachedProduct = useMemo(() => {
    return productsByCategory[category]?.find(
      (item) => item.legacyId === legacyId
    );
  }, [productsByCategory, category, legacyId]);

  const [product, setProduct] = useState(cachedProduct || null);
  const [loading, setLoading] = useState(!cachedProduct);
  const [error, setError] = useState(null);

  const [quantity, setQuantity] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [wishlistMessage, setWishlistMessage] = useState("");
  const [cartMessage, setCartMessage] = useState("");

  useEffect(() => {
    let ignore = false;
    const loadProduct = async () => {
      if (!isLegacyIdValid) {
        setProduct(null);
        setError("Invalid product id");
        setLoading(false);
        return;
      }

      if (cachedProduct) {
        setProduct(cachedProduct);
        setLoading(false);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const result = await fetchProductByCategory(category, legacyId);
        if (!ignore) {
          setProduct(result);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setProduct(null);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadProduct();
    return () => {
      ignore = true;
    };
  }, [cachedProduct, category, legacyId, isLegacyIdValid]);

  if (loading) {
    return (
      <section className="container pt-5 mt-5">
        <p>Loading product...</p>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="container pt-5 mt-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 text-center">
            <h3>Product not found</h3>
            <p className="text-muted">
              {error || "We couldn't find this product. Please go back and try again."}
            </p>
          </div>
        </div>
      </section>
    );
  }

  const handleAddToWishlist = async () => {
    try {
      await addWishlistItem({
        categorySlug: category,
        legacyId,
      });
      setWishlistMessage("Added to wishlist");
    } catch (err) {
      console.error("Error updating wishlist", err);
      setWishlistMessage(err.message || "Could not update wishlist");
    } finally {
      setTimeout(() => setWishlistMessage(""), 1500);
    }
  };

  const handlePlaceOrder = (event) => {
    event.preventDefault();
    setOrderPlaced(true);
  };

  const handleAddToCart = async () => {
    try {
      await addCartItem({
        categorySlug: category,
        legacyId,
        quantity,
      });
      setCartMessage("Added to cart");
    } catch (err) {
      console.error("Error updating cart", err);
      setCartMessage(err.message || "Could not update cart");
    } finally {
      setTimeout(() => setCartMessage(""), 1500);
    }
  };

  return (
    <section className="container pt-5 mt-5 mb-5">
      <div className="row g-4">
        <div className="col-12 col-md-5">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-12 col-md-7">
          <h2 className="mb-2">{product.name}</h2>
          <p className="h5 text-muted mb-3">₹{product.price}</p>

          <p className="text-muted mb-4">
            {product.description ||
              "Elevate your everyday style with this LoomAura favourite."}
          </p>

          <div className="d-flex align-items-center mb-3">
            <label className="me-2 mb-0" htmlFor="quantity">
              Quantity:
            </label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value) || 1)}
              className="form-control"
              style={{ width: "100px" }}
            />
          </div>

          <div className="d-flex flex-wrap gap-2 mb-3">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={handleAddToWishlist}
            >
              <i className="bi bi-heart me-1" />
              Add to Wishlist
            </button>
            <button
              type="button"
              className="btn btn-dark"
              onClick={handleAddToCart}
            >
              <i className="bi bi-cart3 me-1" />
              Add to Cart
            </button>
          </div>

          {wishlistMessage && (
            <p className="text-success small mb-3">{wishlistMessage}</p>
          )}
          {cartMessage && (
            <p className="text-success small mb-3">{cartMessage}</p>
          )}

          <hr />

          <h5 className="mb-3">Checkout</h5>
          <form onSubmit={handlePlaceOrder}>
            <div className="mb-3">
              <label className="form-label" htmlFor="name">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="address">
                Address
              </label>
              <textarea
                id="address"
                className="form-control"
                rows="3"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="phone">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                className="form-control"
                required
              />
            </div>

            <button type="submit" className="btn btn-dark">
              Place Order
            </button>
          </form>

          {orderPlaced && (
            <div className="alert alert-success mt-3 mb-0" role="alert">
              Your order has been placed successfully!
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;


