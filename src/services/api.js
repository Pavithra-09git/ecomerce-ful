const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const GUEST_USER_ID = "demo-user";

const buildQuery = (params = {}) => {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    search.append(key, value);
  });
  const queryString = search.toString();
  return queryString ? `?${queryString}` : "";
};

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const message = payload.message || "Request failed";
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};

export const fetchProducts = (params) =>
  request(`/products${buildQuery(params)}`).then((res) => res.data || []);

export const fetchProductByCategory = (categorySlug, legacyId) =>
  request(`/products/category/${categorySlug}/${legacyId}`);

export const createProduct = (payload) =>
  request("/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateProduct = (id, payload) =>
  request(`/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

export const deleteProduct = (id) =>
  request(`/products/${id}`, {
    method: "DELETE",
  });

export const fetchCartItems = (userId = GUEST_USER_ID) =>
  request(`/cart${buildQuery({ userId })}`).then((res) => res.data || []);

export const addCartItem = ({ userId = GUEST_USER_ID, ...body }) =>
  request("/cart", {
    method: "POST",
    body: JSON.stringify({ userId, ...body }),
  });

export const updateCartItem = (itemId, { userId = GUEST_USER_ID, quantity }) =>
  request(`/cart/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify({ userId, quantity }),
  });

export const deleteCartItem = (itemId, userId = GUEST_USER_ID) =>
  request(`/cart/${itemId}`, {
    method: "DELETE",
    body: JSON.stringify({ userId }),
  });

export const fetchWishlist = (userId = GUEST_USER_ID) =>
  request(`/wishlist${buildQuery({ userId })}`).then((res) => res.data || []);

export const addWishlistItem = ({ userId = GUEST_USER_ID, ...body }) =>
  request("/wishlist", {
    method: "POST",
    body: JSON.stringify({ userId, ...body }),
  });

export const deleteWishlistItem = (itemId, userId = GUEST_USER_ID) =>
  request(`/wishlist/${itemId}`, {
    method: "DELETE",
    body: JSON.stringify({ userId }),
  });

export default {
  fetchProducts,
  fetchProductByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
  fetchCartItems,
  addCartItem,
  updateCartItem,
  deleteCartItem,
  fetchWishlist,
  addWishlistItem,
  deleteWishlistItem,
};

