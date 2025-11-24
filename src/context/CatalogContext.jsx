import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchProducts } from "../services/api";

const CatalogContext = createContext({
  products: [],
  productsByCategory: {},
  loading: true,
  error: null,
  refetch: () => {},
});

export const CatalogProvider = ({ children }) => {
  const [state, setState] = useState({
    products: [],
    loading: true,
    error: null,
  });

  const loadProducts = async () => {
    setState((prev) => ({ ...prev, loading: true }));
    try {
      const data = await fetchProducts();
      setState({ products: data, loading: false, error: null });
    } catch (error) {
      setState({ products: [], loading: false, error: error.message });
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const productsByCategory = useMemo(() => {
    return state.products.reduce((acc, product) => {
      const key = product.categorySlug;
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(product);
      return acc;
    }, {});
  }, [state.products]);

  const value = {
    ...state,
    productsByCategory,
    refetch: loadProducts,
  };

  return (
    <CatalogContext.Provider value={value}>
      {children}
    </CatalogContext.Provider>
  );
};

export const useCatalog = () => useContext(CatalogContext);

export const useCategoryProducts = (categorySlug) => {
  const { productsByCategory, loading, error } = useCatalog();
  return {
    products: productsByCategory[categorySlug] || [],
    loading,
    error,
  };
};

export default CatalogContext;

