import React from "react";
import { Link } from "react-router-dom";

export const skirts = [
  { id: 1, name: "Flare Fit Calf Length High Rise Tiered Long Skirt Made With Comfortable Fabric", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/products/YWSK00065OFFWHITE_1_e357a898-2d99-41c7-b4ca-6c725eb26363.jpg?v=1743163051&width=1200" },
  { id: 2, name: "Calf Length Solid Betty Skirt With Side Slit And Patch Pockets", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/LSK00112BROWN_1_d53021a9-faa4-40a3-a327-cc42aad4d24e.jpg?v=1755844496&width=1200" },
  { id: 3, name: "Flare Fit Calf Length High Rise Elasticated Waist Skirt", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/YWSK00053PALEPINK_1.jpg?v=1741594225&width=1200" },
  { id: 4, name: "Ankle Length Flare Fit Floral Printed Skirt", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/WSK00018BLACK_1.jpg?v=1744059056&width=12000" },
  { id: 5, name: "Flare Fit Tropical Print Ankle Length High Rise Skirt", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/YWSK00113OFFWHITE_1_ea7d2aa5-fc7a-49c7-a256-67928b7e8654.jpg?v=1743163069&width=1200" },
  { id: 6, name: "Slim Fit Printed High Rise Skirt", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/LSK00113COBALTBLUE_1.jpg?v=1740675313&width=1200" },
  { id: 7, name: "Flare Fit Knee Length Skirts", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/WSK00005BLACK_1.jpg?v=1740659913&width=1200" },
  { id: 8, name: "Tiered High Rise Skirt", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WSK00021BROWN_1.jpg?v=1753433166&width=1200" },
  { id: 9, name: "Solid High Rise Calf Length With Patch Pocket Detail Skirt", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WATHL00015SAGE_1.jpg?v=1741593904&width=1200" },
  { id: 10, name: "Flare Fit Floral Mid Rise Skirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/products/LSK00060BLUE_1_0d46a0a7-11e2-4880-8db8-a7dab86e8899.jpg?v=1740683788&width=1200" },
  { id: 11, name: "Slim Fit Skirt With Checkered Print", price: "₹759.00", image: "https://styleunion.in/cdn/shop/files/YWSK00078SKYBLUE_1_50f6b2f6-66d0-4e81-bdeb-feb24aafcae3.jpg?v=1753709939&width=1200" },
  { id: 12, name: "Flare Fit Checkered Skirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWSK00009DUSTYPINK_1.jpg?v=1740668134&width=1200" },
];

const Skirts = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {skirts.map((skirt) => (
          <div key={skirt.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/skirt/${skirt.id}`}
              className="text-decoration-none text-dark"
            >
              <img
                src={skirt.image}
                alt={skirt.name}
                className="img-fluid"
                style={{ transition: "transform 0.3s ease" }}
              />
              <p className="mt-2 mb-1 fw-medium">{skirt.name}</p>
              <p className="text-muted">{skirt.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skirts;
