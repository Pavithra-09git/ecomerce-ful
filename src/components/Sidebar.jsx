import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaTachometerAlt, FaBoxOpen, FaUsers, FaBars } from "react-icons/fa";


const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`sidebar ${isOpen ? "open" : "collapsed"}`}>
      <button className="toggle-btn" onClick={() => setIsOpen(!isOpen)}>
        <FaBars />
      </button>

      <h2 className="sidebar-title">Admin Menu</h2>
      <nav className="sidebar-nav">
        <NavLink to="/" className="sidebar-btn" activeClassName="active">
          <FaHome /> <span>Home</span>
        </NavLink>
        <NavLink to="/admin/dashboard" className="sidebar-btn" activeClassName="active">
          <FaTachometerAlt /> <span>Dashboard</span>
        </NavLink>
        <NavLink to="/admin/order" className="sidebar-btn" activeClassName="active">
          <FaBoxOpen /> <span>Orders</span>
        </NavLink>
        <NavLink to="/admin/user" className="sidebar-btn" activeClassName="active">
          <FaUsers /> <span>Users</span>
        </NavLink>
        <NavLink to="/admin/product" className="sidebar-btn" activeClassName="active">
          <FaUsers /> <span>Products</span>
        </NavLink>

      <NavLink to="/admin/settings" className="sidebar-btn" activeClassName="active">
          <FaUsers /> <span>Admin Settings</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
