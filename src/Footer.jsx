import React from 'react'

const Footer = () => {
  return (
   <>

   <footer className="footer">
  <div className="footer-container">
    
    {/* <!-- Column 1: Brand --> */}
    <div className="footer-col">
      <h4 className="footer-title">LoomAura</h4>
      <p className="footer-text">Minimalism meets emotion. Curated for women who lead with style.</p>
    </div>
{/* 
    <!-- Column 2: Navigation --> */}
    <div className="footer-col">
      <h4 className="footer-title">Explore</h4>
      <ul className="footer-list">
        <li><a href="#" className="footer-link">Home</a></li>
        <li><a href="#" className="footer-link">Shop</a></li>
        <li><a href="#" className="footer-link">What's New</a></li>
        <li><a href="#" className="footer-link">Contact</a></li>
      </ul>
    </div>
{/* 
    <!-- Column 3: Social --> */}
    <div className="footer-col">
      <h4 className="footer-title">Connect</h4>
      <ul className="footer-list">
        <li><a href="#" className="footer-link">Instagram</a></li>
        <li><a href="#" className="footer-link">Pinterest</a></li>
        <li><a href="#" className="footer-link">Email Us</a></li>
      </ul>
    </div>

  </div>

  <div className="footer-bottom">
    <p>&copy; 2025 LoomAura. All rights reserved.</p>
  </div>
</footer>

   </>
  )
}

export default Footer
