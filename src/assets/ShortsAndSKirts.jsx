import React from "react";
import { Link } from "react-router-dom";

export const shortsAndSkirts = [
  { id: 1, name: "Relaxed Fit Mid Rise Shorts", price: "₹399.00", image: "https://styleunion.in/cdn/shop/files/LSEB00021BLACK_1_470d52f7-e80b-4a19-a3f1-337399e7bc2a.jpg?v=1740669959&width=1200" },
  { id: 2, name: "Flare Fit Floral Mid Rise Skirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/products/LSK00060BLUE_1_0d46a0a7-11e2-4880-8db8-a7dab86e8899.jpg?v=1740683788&width=1200" },
  { id: 3, name: "Slim Fit Skirt With Checkered Print", price: "₹450.00", image: "https://styleunion.in/cdn/shop/files/YWSK00078SKYBLUE_1_50f6b2f6-66d0-4e81-bdeb-feb24aafcae3.jpg?v=1753709939&width=1200" },
  { id: 4, name: "Above Knee A-Line Checkered Mini Betty Skirt With Belt Detailing", price: "₹700.00", image: "https://styleunion.in/cdn/shop/files/YWSK00081WALNUT_1_bb9e58a1-b3ab-402a-a5cb-be5040213e7b.jpg?v=1744056239&width=1200" },
  { id: 5, name: "Athleisure Parachute Pant", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/LSFB00093GREY_1.jpg?v=1747662428&width=1200" },
  { id: 6, name: "Checkered High Rise Betty Skirt", price: "₹450.00", image: "https://styleunion.in/cdn/shop/files/YWSK00022BLACK_1.jpg?v=1740665279&width=1200" },
  { id: 7, name: "Flare Fit Solid Skirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWSK00041OFFWHITE_1.jpg?v=1740667296&width=1200" },
  { id: 8, name: "Flare Fit Checkered Skirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWSK00009DUSTYPINK_1.jpg?v=1740668134&width=1200" },
  { id: 9, name: "Printed Above Knee Mid Rise Lounge Shorts", price: "₹349.00", image: "https://styleunion.in/cdn/shop/files/WCSH00050MISTYROSE_1.jpg?v=1742905923&width=1200" },
  { id: 10, name: "Mid Rise Shorts", price: "₹300.00", image: "https://styleunion.in/cdn/shop/files/LSFB00101BLUE_1.jpg?v=1740670234&width=1200" },
  { id: 11, name: "Printed Lounge Shorts", price: "₹400.00", image: "https://styleunion.in/cdn/shop/files/WCSH00008BLACK_1.jpg?v=1740667421&width=1200" },
  { id: 12, name: "Flare Fit Calf Length High Rise Elasticated Waist Skirt", price: "₹700.00", image: "https://styleunion.in/cdn/shop/files/YWSK00053PALEPINK_2.jpg?v=1741594225&width=800" },
];

const ShortsSection = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {shortsAndSkirts.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/shorts/${item.id}`}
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

export default ShortsSection;
