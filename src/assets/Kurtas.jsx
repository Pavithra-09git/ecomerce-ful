import React from "react";
import { Link } from "react-router-dom";

export const kurtas = [
  { id: 1, name: "Straight Fit Floral Knee Length Kurta", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/EEST00137BLUEINDIGO_1.jpg?v=1740663887&width=1200" },
  { id: 2, name: "Straight Fit Collar Coordinated Code Kurta With Pant Set", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/EMS00046GREENDUSTY_1.jpg?v=1744100220&width=1200" },
  { id: 3, name: "Straight Fit Embroidered Kurta With Pant Set", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/EMS00011BLACK_1.jpg?v=1740665118&width=1200" },
  { id: 4, name: "Straight Fit Printed Kurta With Pant Set", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/EMESS00001DUSTYGREY_2.jpg?v=1741420050&width=800" },
  { id: 5, name: "Regular Fit Printed Kurta With Pant Set", price: "₹1,199.00", image: "https://styleunion.in/cdn/shop/files/EMESS00024GREY_1.jpg?v=1751288088&width=1200" },
  { id: 6, name: "Embroidered Yoke V Neck Alia Cut Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/IT00089BLACK_1.jpg?v=1754738468&width=1200" },
  { id: 7, name: "Printed Cotton V Neck Kurta Set with Dupatta", price: "₹1,399.00", image: "https://styleunion.in/cdn/shop/files/ES00322GREEN_1.jpg?v=1753856443&width=1200" },
  { id: 8, name: "V-Neck Below Knee Three-Fourth Sleeve Flared Printed Kurta", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/EFK00113DUSTYPEACH_1_8c4c8aba-7640-43ae-8228-475be62bda9a.jpg?v=1746471601&width=1200" },
  { id: 9, name: "Embroidered Round Neck Knee Length Three-Fourth Sleeve Straight Fit Kurta", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/EEST00236BLACK_1.jpg?v=1745491776&width=1200" },
  { id: 10, name: "Printed Cotton V Neck Kurta Set with Dupatta", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/ES00082MAUVE_1_1f71510a-cc97-4624-a6bf-9f5069cd018c.jpg?v=1753856234&width=1200" },
  { id: 11, name: "Band Collar Printed Flared Short Kurta", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/ESHK00033ARCTICBLUE_1.jpg?v=1755935914&width=1200" },
  { id: 12, name: "Smocked Crop Top With Lapel Collar Jacket Shrug", price: "₹450.00", image: "https://styleunion.in/cdn/shop/files/NET00157DARKBROWN_1.jpg?v=1755935767&width=1200" },
];

const Kurtas = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {kurtas.map((kurta) => (
          <div key={kurta.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/kurta/${kurta.id}`}
              className="text-decoration-none text-dark"
            >
              <img
                src={kurta.image}
                alt={kurta.name}
                className="img-fluid"
                style={{ transition: "transform 0.3s ease" }}
              />
              <p className="mt-2 mb-1 fw-medium">{kurta.name}</p>
              <p className="text-muted">{kurta.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Kurtas;
