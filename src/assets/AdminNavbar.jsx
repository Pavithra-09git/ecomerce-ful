import React, { useState } from 'react';

import { Link } from 'react-router-dom';
import AdminNotification from '../components/AdminNotification';

const AdminNavbar = () => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <>
      {/* Mobile Navbar */}
      <nav className="navbar fixed-top d-lg-none bg-light py-2">
        <div className="container">
          <Link to="/admin-login" className="navbar-brand fw-bold">LoomAura</Link>
          <div className="d-flex gap-3">
            <Link to="/wishlist"><i className="bi bi-heart"></i></Link>
            <Link to="/cart"><i className="bi bi-cart3"></i></Link>
            <Link to="/profile"><i className="bi bi-person"></i></Link>
          </div>
        </div>
      </nav>

      {/* Desktop Navbar */}
      <nav className="navbar fixed-top d-none d-lg-flex bg-white py-3">
        <div className="container justify-content-between">
          <Link className="navbar-brand fw-bold" to="/">LoomAura</Link>

          <form className="d-flex mx-3" role="search">
            <input 
              className="form-control me-2" 
              type="search" 
              placeholder="Search" 
              aria-label="Search" 
            />
            <button className="btn btn-outline-secondary" type="submit">Search</button>
          </form>

          <div className="d-flex gap-3 position-relative">
            {/* Notification Icon */}
            <i 
              className="bi bi-bell" 
              style={{ cursor: 'pointer' }} 
              onClick={() => setShowNotifications(!showNotifications)}
              aria-expanded={showNotifications}
              aria-controls="admin-notification-dropdown"
            ></i>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div 
                id="admin-notification-dropdown" 
                className="notification-dropdown"
              >
                <AdminNotification />
              </div>
            )}

            <Link to="/admin/settings"><i className="bi bi-gear"></i></Link>
            <Link to="/admin/profile"><i className="bi bi-person"></i></Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default AdminNavbar;

