import React from "react";
import { Link } from "react-router-dom";

export const dressProducts = [
  { id: 1, name: "Floral V-Neck Dress", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/WD00227BLACK_2.jpg?v=1749377837&width=800" },
  { id: 2, name: "Red Midi Dress", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WD00246PINK_1.jpg?v=1751886760&width=1200" },
  { id: 3, name: "Square Neck Sleeveless Dress", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WD00163OFFWHITE_2.jpg?v=1741593936&width=1200" },
  { id: 4, name: "V-Neck Short Sleeve Dress", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WD00285DARKBLUE_1.jpg?v=1749377847&width=1200" },
  { id: 5, name: "Sage Green Wrap Dress", price: "₹1,599.00", image: "https://styleunion.in/cdn/shop/files/WD00249LIGHTGREEN_1.jpg?v=1753433083&width=1200" },
  { id: 6, name: "Abstract A-Line Dress", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/YWD00235BLUE_1.jpg?v=1752219424&width=1200" },
  { id: 7, name: "Sleeveless Print Dress", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/WD00210MARRON_1.jpg?v=1753433076&width=1200" },
  { id: 8, name: "Strappy Tiered Dress", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/ID00109PARADISEPINK_1.jpg?v=1750688622&width=1200" },
  { id: 9, name: "Trendy Flare Dress", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/YWD00132SAGELEAF_2.jpg?v=1747663173&width=1200" },
  { id: 10, name: "Flare Tiered Dress", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/ID00065BLUE_1.jpg?v=1744056851&width=1200" },
  { id: 11, name: "Printed Knee-Length Dress", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/ND00037PINKSALT_1.jpg?v=1744269097&width=1200" },
  { id: 12, name: "Shirt Dress", price: "₹650.00", image: "https://styleunion.in/cdn/shop/files/ID00066MULTI_1_4dadeab8-58a6-4df6-bba7-236060df8092.jpg?v=1744269105&width=1200" },
  { id: 13, name: "Square Neck Calf Dress", price: "₹700.00", image: "https://styleunion.in/cdn/shop/files/YWD00114MAUVE_1.jpg?v=1741160253&width=1200" },
  { id: 14, name: "Tie-Up Strap Dress", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWD00123RED_1.jpg?v=1749378247&width=1200" },
  { id: 15, name: "Belted Shirt Dress", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/ID00104CREAM_1.jpg?v=1747662386&width=1200" },
  { id: 16, name: "Calf-Length Sleeveless Dress", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WD00143LIGHTOLIVE_1_8aad5acd-2868-42e9-8ee2-23e84f17d876.jpg?v=1746533908&width=1200" },
];

const Dresses = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {dressProducts.map((product) => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/dresses/${product.id}`}
              className="text-decoration-none text-dark"
            >
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid"
                style={{ transition: "transform 0.3s ease" }}
              />
              <p className="mt-2 mb-1 fw-medium">{product.name}</p>
              <p className="text-muted">{product.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Dresses;
