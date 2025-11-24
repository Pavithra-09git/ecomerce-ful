import React from 'react';
import { Link } from 'react-router-dom';




const Navbar = () => {
  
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
        <Link to="/admin-login" className="navbar-brand fw-bold">LoomAura</Link>
          <ul className="navbar-nav d-flex flex-row gap-4">
            <li><Link className="nav-link" to="/">Home</Link></li>
            <li><Link className="nav-link" to="/dresses">Dress</Link></li>
            <li><Link className="nav-link" to="/topwear">Top Wear</Link></li>
            <li><Link className="nav-link" to="/bottom">Bottom Wear</Link></li>
          </ul>
          <div className="d-flex gap-3">
            <Link to="/wishlist"><i className="bi bi-heart"></i></Link>
            <Link to="/cart"><i className="bi bi-cart3"></i></Link>
            <Link to="/profile"><i className="bi bi-person"></i></Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
