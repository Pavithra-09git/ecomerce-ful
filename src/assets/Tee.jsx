import React from "react";
import { Link } from "react-router-dom";

export const tees = [
  { id: 1, name: "Oversize Graphic T-Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/LGT00189ROSEWOOD_1.jpg?v=1753700423&width=1200" },
  { id: 2, name: "Oversize Graphic Short Sleeve T-Shirt", price: "₹399.00", image: "https://styleunion.in/cdn/shop/files/YWGT00131BLACK_1.jpg?v=1741160410&width=1200" },
  { id: 3, name: "Printed Tie-Up Neck Full Sleeve Crop Top", price: "₹650.00", image: "https://styleunion.in/cdn/shop/files/YWTO00084BROWN_1.jpg?v=1741594301&width=1200" },
  { id: 4, name: "Oversize Graphic Short Sleeve T-Shirt", price: "₹399.00", image: "https://styleunion.in/cdn/shop/files/YWGT00138LIGHTCREAM_1.jpg?v=1741160418&width=1200" },
  { id: 5, name: "Betty T-Shirt With Neck Ring Pullar Zipper", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWTO00222WINE_1.jpg?v=1741594324&width=1200" },
  { id: 6, name: "Solid Round Neck Pleated Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WTO00121OLIVE_1.jpg?v=1755082413&width=1200" },
  { id: 7, name: "Fitted Striped Polo Neck Betty Partial Zipper Opening T-Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWET00051DUSTYROSE_1.jpg?v=1754739326&width=1200" },
  { id: 8, name: "Betty Peterpan Collar Fashion T-Shirt", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/YWFT00122BLACK_1.jpg?v=1749378372&width=1200" },
  { id: 9, name: "Betty Round Neck Fashion Tee With Chevron Pattern", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWFT00255OFFWHITE_1.jpg?v=1750689355&width=1200" },
  { id: 10, name: "Betty Fashion Striped Detail Knitted T-Shirt", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/YWFT00111OFFWHITE_2.jpg?v=1749378360&width=1200" },
  { id: 11, name: "Slim Fit Solid T-Shirt", price: "₹799.00", image: "https://styleunion.in/cdn/shop/products/LFT00064BLACK_2.jpg?v=1751293779&width=800" },
  { id: 12, name: "Betty Relaxed Fit Fashion T-Shirt With Extended Sleeves", price: "₹550.00", image: "https://styleunion.in/cdn/shop/files/YWFT00142WINE_2.jpg?v=1749378385&width=1200" },
];

const Tees = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {tees.map((tee) => (
          <div key={tee.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/tees/${tee.id}`}
              className="text-decoration-none text-dark"
            >
              <img
                src={tee.image}
                alt={tee.name}
                className="img-fluid"
                style={{ transition: "transform 0.3s ease" }}
              />
              <p className="mt-2 mb-1 fw-medium">{tee.name}</p>
              <p className="text-muted">{tee.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Tees;
