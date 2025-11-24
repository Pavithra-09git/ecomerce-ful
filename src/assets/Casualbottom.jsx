import React from "react";
import { Link } from "react-router-dom";

export const casualBottoms = [
  { id: 1, name: "Straight Fit Printed High Rise Palazzo", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WPL00038DARKBLUE_1_8b014794-3ea9-404b-ba7b-3a3c9df84bfc.jpg?v=1751886843&width=1200" },
  { id: 2, name: "Solid High Rise Palazzos", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/YWPL00015BRICK_5.jpg?v=1740665296&width=1200" },
  { id: 3, name: "Solid Full-Length Bootcut High Rise Jeans With Patch Pocket & Front Slit", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/WPL00024OLIVE_1.jpg?v=1740664391&width=1200" },
  { id: 4, name: "Solid Mid Rise Palazzos", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WPL00056BLACK_1_65d6c095-da6f-42d2-855d-200f902b1756.jpg?v=1742929335&width=1200" },
  { id: 5, name: "Cotton Straight Skirt", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WATHL00058BROWN_1.jpg?v=1753433034&width=1200" },
  { id: 6, name: "Full Length Fashion High Rise Solid Pant With Pockets", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWFP00019OLIVE_1.jpg?v=1752757933&width=1200" },
  { id: 7, name: "Flare Fit Knee Length Skirts", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/WSK00005BLACK_1.jpg?v=1740659913&width=1200" },
  { id: 8, name: "Tiered High Rise Skirt", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WSK00021BROWN_1.jpg?v=1753433166&width=1200" },
  { id: 9, name: "Solid High Rise Calf Length With Patch Pocket Detail Skirt", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WATHL00015SAGE_1.jpg?v=1741593904&width=1200" },
  { id: 10, name: "Regular Fit Solid Mid Rise Trousers", price: "₹899.00", image: "https://styleunion.in/cdn/shop/products/LT00110BEIGE_1.jpg?v=1744192478&width=1200" },
  { id: 11, name: "Woven Embroidered Palazzos", price: "₹700.00", image: "https://styleunion.in/cdn/shop/files/WPL00041OFFWHITE_2.jpg?v=1749378009&width=1200" },
  { id: 12, name: "Athleisure Parachute Pant", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/LSFB00093GREY_1.jpg?v=1747662428&width=1200" },
  { id: 13, name: "Above Ankle Solid Straight Fit Pants", price: "₹300.00", image: "https://styleunion.in/cdn/shop/files/ESPT00031LIGHTGREEN_2.jpg?v=1745491857&width=1200" },
];

const CasualBottoms = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {casualBottoms.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/casual/${item.id}`}
              className="text-decoration-none text-dark"
            >
              <img
                src={item.image}
                alt={item.name}
                className="img-fluid"
                style={{ transition: "transform 0.3s ease" }}
              />
              <p className="mt-2 mb-1 fw-medium">{item.name}</p>
              <p className="text-muted">{item.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CasualBottoms;
