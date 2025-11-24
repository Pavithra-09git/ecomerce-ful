import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./Home";

// // Category pages
import ProtectedRoute from "./components/ProtectedRoute";
import CategoryPage from "./pages/CategoryPage";

import ProductDetail from "./ProductDetail";
import Wishlist from "./Wishlist";
import Cart from "./Cart";
import UserProfile from "./UserProfile";
import Explore from "./Explore";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <App />,
//     children: [
//       { index: true, element: <Home /> },

//       // Category routes
//       { path: "crop", element: <Crop /> },
//       { path: "dresses", element: <Dresses /> },
//       {path:"topwear",element:<Topwear/>},
//      { path: "bottom", element: <BottomWear/> },
//       { path: "shirts", element: <Shirts /> },
//       { path: "kurta", element: <Kurta /> },
//       { path: "tees", element: <Tees /> },
//       { path: "jeans", element: <Jeans /> },
//       { path: "skirt", element: <Skirts /> },
//       { path: "casual", element: <Casual /> },
//       { path: "jackets", element: <Jackets /> },
//       { path: "shorts", element: <Shorts /> },

//       // Dynamic Product page route (optional)
//       // { path: "product/:id", element: <ProductPage /> },
//     ],
//   },
// ]);

// export default router;
import AdminLayout from "./components/AdminLayout";
import Dashboard from "./Dashboard";
import AdminLogin from './components/AdminLogin'
import Orders from "./components/Order";
import Users from "./components/User";
import Products from './components/Products'
// import Products from "./admin/Products";
import Settings from "./components/Settings";
import AdminProfile from "./AdminProfile";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "crop", element: <CategoryPage categorySlug="crop" title="Crop Shop" /> },
      { path: "dresses", element: <CategoryPage categorySlug="dresses" title="Dresses" /> },
      { path: "topwear", element: <CategoryPage categorySlug="topwear" title="Topwear" /> },
      { path: "bottom", element: <CategoryPage categorySlug="bottom" title="Bottomwear" /> },
      { path: "shirts", element: <CategoryPage categorySlug="shirts" title="Shirts" /> },
      { path: "kurta", element: <CategoryPage categorySlug="kurta" title="Kurtas" /> },
      { path: "tees", element: <CategoryPage categorySlug="tees" title="Tees" /> },
      { path: "jeans", element: <CategoryPage categorySlug="jeans" title="Jeans" /> },
      { path: "skirt", element: <CategoryPage categorySlug="skirt" title="Skirts" /> },
      { path: "casual", element: <CategoryPage categorySlug="casual" title="Casual Bottoms" /> },
      { path: "jackets", element: <CategoryPage categorySlug="jackets" title="Jackets" /> },
      { path: "shorts", element: <CategoryPage categorySlug="shorts" title="Shorts" /> },
      { path: "product/:category/:id", element: <ProductDetail /> },
      { path: "wishlist", element: <Wishlist /> },
      { path: "cart", element: <Cart /> },
      { path: "profile", element: <UserProfile /> },
      { path: "explore", element: <Explore /> },
    ],
  },
   {
    path: "/admin-login",
    element: <AdminLogin />,
  },
  {
    path: "/admin",
    element: <ProtectedRoute />,
    children: [
      {
        path: "",
        element: <AdminLayout />,
        children: [
          { index: true, element: <Dashboard /> }, 
          { path: "dashboard", element: <Dashboard /> }, 
          { path: "order", element: <Orders/> }, 
          {path:"user",element:<Users/>},
          {path:"product",element:<Products/>},
          {path:"settings",element:<Settings/>},
          {path:"profile",element:<AdminProfile/>}
        ],
      },
    ],
  },

]);


export default router;