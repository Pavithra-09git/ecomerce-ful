import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

import AdminNavbar from "../assets/AdminNavbar";

const AdminLayout = () => {
  return (
  
    <div className="admin-layout">
    <AdminNa
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
