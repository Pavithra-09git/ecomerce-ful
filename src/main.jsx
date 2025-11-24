import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import router from "./Router";
import { CatalogProvider } from "./context/CatalogContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CatalogProvider>
      <RouterProvider router={router} />  {/* Use RouterProvider */}
    </CatalogProvider>
  </StrictMode>
);
