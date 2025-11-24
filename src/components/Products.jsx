import React, { useEffect, useMemo, useState } from "react";
import {
  createProduct,
  deleteProduct,
  fetchProducts,
} from "../services/api";
import { useCatalog } from "../context/CatalogContext";

const CATEGORY_OPTIONS = [
  { slug: "dresses", label: "Dresses" },
  { slug: "topwear", label: "Topwear" },
  { slug: "bottom", label: "Bottomwear" },
  { slug: "casual", label: "Casual Bottoms" },
  { slug: "crop", label: "Crop Tops" },
  { slug: "jeans", label: "Jeans" },
  { slug: "jackets", label: "Jackets" },
  { slug: "tees", label: "Tees" },
  { slug: "shirts", label: "Shirts" },
  { slug: "kurta", label: "Kurtas" },
  { slug: "skirt", label: "Skirts" },
  { slug: "shorts", label: "Shorts" },
];

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    categorySlug: "dresses",
    price: "",
    image: "",
    stock: 10,
  });
  const [saving, setSaving] = useState(false);
  const { refetch: refetchCatalog } = useCatalog();

  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchProducts();
      setProducts(response);
    } catch (err) {
      console.error("Error loading products", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateProduct = async (event) => {
    event.preventDefault();
    const option = CATEGORY_OPTIONS.find(
      (item) => item.slug === formData.categorySlug
    );
    const priceNumber = Number(formData.price);
    if (!option || Number.isNaN(priceNumber)) {
      setError("Please provide valid category and price");
      return;
    }

    const categoryItems = products.filter(
      (item) => item.categorySlug === option.slug
    );
    const nextLegacyId =
      categoryItems.reduce(
        (max, item) => Math.max(max, Number(item.legacyId) || 0),
        0
      ) + 1;

    setSaving(true);
    try {
      const payload = {
        name: formData.name,
        categorySlug: option.slug,
        category: option.label,
        price: priceNumber,
        stock: Number(formData.stock) || 0,
        image:
          formData.image ||
          "https://placehold.co/600x800/EEE/000?text=LoomAura",
        description: "Added from admin console",
        legacyId: nextLegacyId,
      };
      const created = await createProduct(payload);
      setProducts((prev) => [created, ...prev]);
      refetchCatalog();
      setFormData({
        name: "",
        categorySlug: option.slug,
        price: "",
        image: "",
        stock: 10,
      });
      setError(null);
    } catch (err) {
      console.error("Error creating product", err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm("Remove this product?")) return;
    try {
      await deleteProduct(productId);
      setProducts((prev) => prev.filter((item) => item._id !== productId));
      refetchCatalog();
      if (selectedProduct?._id === productId) {
        setSelectedProduct(null);
      }
    } catch (err) {
      console.error("Error deleting product", err);
      setError(err.message);
    }
  };

  const filteredProducts = useMemo(() => products, [products]);

  return (
    <div className="products-container">
      <h2>Products</h2>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form className="row g-3 mb-4" onSubmit={handleCreateProduct}>
        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Product name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            name="categorySlug"
            value={formData.categorySlug}
            onChange={handleInputChange}
          >
            {CATEGORY_OPTIONS.map((option) => (
              <option key={option.slug} value={option.slug}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <input
            type="number"
            className="form-control"
            placeholder="Price (₹)"
            name="price"
            min="0"
            value={formData.price}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="col-md-3">
          <input
            type="url"
            className="form-control"
            placeholder="Image URL"
            name="image"
            value={formData.image}
            onChange={handleInputChange}
          />
        </div>
        <div className="col-md-2 d-grid">
          <button
            type="submit"
            className="btn btn-dark"
            disabled={saving || loading}
          >
            {saving ? "Saving..." : "Add product"}
          </button>
        </div>
      </form>

      {loading ? (
        <p>Loading products...</p>
      ) : (
      <table className="product-table">
        <thead>
          <tr>
            <th>Legacy ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map(product => (
            <tr key={product._id}>
              <td>{product.legacyId}</td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>₹{product.price}</td>
              <td>{product.stock}</td>
              <td>
                <button onClick={() => setSelectedProduct(product)}>View</button>
                <button disabled>Edit</button>
                <button onClick={() => handleDeleteProduct(product._id)}>Delete</button>
              </td>
            </tr>
          )) }
        </tbody>
      </table>
      )}

      {/* Details */}
      {selectedProduct && (
        <div className="product-details">
          <h3>{selectedProduct.name}</h3>
          <p><strong>ID:</strong> {selectedProduct._id}</p>
          <p><strong>Legacy ID:</strong> {selectedProduct.legacyId}</p>
          <p><strong>Category:</strong> {selectedProduct.category}</p>
          <p><strong>Price:</strong> ₹{selectedProduct.price}</p>
          <p><strong>Stock:</strong> {selectedProduct.stock}</p>
          <p><strong>Description:</strong> {selectedProduct.description}</p>
          <button disabled>Update Info</button>
          <button disabled>Toggle Visibility</button>
          <button onClick={() => setSelectedProduct(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default Products;
