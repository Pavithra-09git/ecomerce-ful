import React from "react";
import { Link } from "react-router-dom";

export const shirts = [
  { id: 1, name: "Schiffi Cotton Shirt", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WSH00127WHITE_1.jpg?v=1753433150&width=1200" },
  { id: 2, name: "Printed Full Sleeve Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/IT00058APPLEGREEN_1.jpg?v=1753432928&width=1200" },
  { id: 3, name: "Printed Full Sleeve Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WSH00069BLACK_1_fe020fd7-7c6b-445f-9465-16f0931552f2.jpg?v=1740661934&width=1200" },
  { id: 4, name: "Regular Fit Solid Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/YWSH00037LIGHTBLUE_1.jpg?v=1740666238&width=1200" },
  { id: 5, name: "Solid Short Sleeve Crop Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWSH00081CREAM_1.jpg?v=1741594206&width=1200" },
  { id: 6, name: "Oversized Printed High Low Shirt", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/ITU00016INKBLUE_2.jpg?v=1740661137&width=800" },
  { id: 7, name: "Relaxed Fit Printed Full Sleeve Shirt", price: "₹649.00", image: "https://styleunion.in/cdn/shop/files/IT00025OFFWHITE_2_b485f238-b87a-43bb-80b6-2777e0a31821.jpg?v=1741593470&width=800" },
  { id: 8, name: "Tie Up Crop Top Shirt", price: "₹700.00", image: "https://styleunion.in/cdn/shop/files/IT00031BROWNSUGAR_1_208ca785-cd98-42d6-a031-f7b032956070.jpg?v=1741593493&width=1200" },
  { id: 9, name: "Regular Fit Solid Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/LTO00577CREAM_1.jpg?v=1755844616&width=1200" },
  { id: 10, name: "Regular Fit Solid Shirt", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WSH00052DUSTYPURPLE_1.jpg?v=1741163606&width=1200" },
  { id: 11, name: "Regular Fit Structured Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WSH00055BLACK_1.jpg?v=1741603035&width=1200" },
  { id: 12, name: "Smocked Crop Top With Lapel Collar Jacket Shrug", price: "₹450.00", image: "https://styleunion.in/cdn/shop/files/NET00157DARKBROWN_1.jpg?v=1755935767&width=1200" },
  { id: 13, name: "Structured Short Sleeve Floral Knit Shirty", price: "₹400.00", image: "https://styleunion.in/cdn/shop/files/YWSH00124DUSTYPINK_1.jpg?v=1742929934&width=1200" },
  { id: 14, name: "Printed Full Sleeve Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/WSH00114OFFWHITE_1.jpg?v=1741594008&width=1200" },
  { id: 15, name: "Betty Checkered Shirt With Inner", price: "₹500.00", image: "https://styleunion.in/cdn/shop/files/YWSH00060PINK_1.jpg?v=1749448149&width=1200" },
  { id: 16, name: "Solid Front Open Loungewear Shirt", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WSTO00045RUST_2.jpg?v=1749452170&width=1200" },
];

const Shirts = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {shirts.map((shirt) => (
          <div key={shirt.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/shirts/${shirt.id}`}
              className="text-decoration-none text-dark"
            >
              <img
                src={shirt.image}
                alt={shirt.name}
                className="img-fluid"
                style={{ transition: "transform 0.3s ease" }}
              />
              <p className="mt-2 mb-1 fw-medium">{shirt.name}</p>
              <p className="text-muted">{shirt.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Shirts;
