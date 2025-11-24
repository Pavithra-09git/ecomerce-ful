// import React from "react";

// const bottomwearProducts = [
//   { id: 1, name: "Straight Fit Full Length High Rise Light Wash Denim With Side Rivet Look Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WFJ00031MIDSTONE_1_f4acfba8-4b5c-499d-86aa-3668c722c52b.jpg?v=1741160069&width=1200", link: "/product1.html" },
//   { id: 2, name: "Overdyed Cargo With Street Look", price: "₹1,399.00", image: "https://styleunion.in/cdn/shop/files/WFJ00041BEIGE_1.jpg?v=1750689287&width=1200", link: "/product2.html" },
//   { id: 3, name: "Solid Full-Length Bootcut High Rise Jeans With Patch Pocket & Front Slit", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WFJ00012MIDSTONE_1.jpg?v=1749562480&width=1200", link: "/product3.html" },
//   { id: 4, name: "Highwaist Street Look Cargos", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00038BLACK_1.jpg?v=1749377919&width=1200", link: "/product4.html" },
//   { id: 5, name: "Slouch Fit High Rise Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/products/LFJ00109OFFWHITE_1.jpg?v=1740683853&width=1200", link: "/product5.html" },
//   { id: 6, name: "Full Length Fashion High Rise Solid Pant With Pockets", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWFP00019OLIVE_1.jpg?v=1752757933&width=1200", link: "/product6.html" },
//   { id: 7, name: "Flare Fit Knee Length Skirts", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/WSK00005BLACK_1.jpg?v=1740659913&width=1200", link: "/product7.html" },
//   { id: 8, name: "Tiered High Rise Skirt", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WSK00021BROWN_1.jpg?v=1753433166&width=1200", link: "/product8.html" },
//   { id: 9, name: "Solid High Rise Calf Length With Patch Pocket Detail Skirt", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WATHL00015SAGE_1.jpg?v=1741593904&width=1200", link: "/product9.html" },
//   { id: 10, name: "Flare Fit Floral Mid Rise Skirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/products/LSK00060BLUE_1_0d46a0a7-11e2-4880-8db8-a7dab86e8899.jpg?v=1740683788&width=1200", link: "/product10.html" },
//   { id: 11, name: "Regular Fit Solid Mid Rise Trousers", price: "₹899.00", image: "https://styleunion.in/cdn/shop/products/LT00110BEIGE_1.jpg?v=1744192478&width=1200", link: "/product11.html" },
//   { id: 12, name: "Smocked Crop Top With Lapel Collar Jacket Shrug", price: "₹450.00", image: "https://styleunion.in/cdn/shop/files/NET00157DARKBROWN_1.jpg?v=1755935767&width=1200", link: "/product12.html" },
//   { id: 13, name: "Woven Embroidered Palazzos", price: "₹700.00", image: "https://styleunion.in/cdn/shop/files/WPL00041OFFWHITE_2.jpg?v=1749378009&width=1200", link: "/product13.html" },
//   { id: 14, name: "Athleisure Parachute Pant", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/LSFB00093GREY_1.jpg?v=1747662428&width=1200", link: "/product14.html" },
//   { id: 15, name: "Above Ankle Solid Straight Fit Pants", price: "₹300.00", image: "https://styleunion.in/cdn/shop/files/ESPT00031LIGHTGREEN_2.jpg?v=1745491857&width=1200", link: "/product15.html" },
//   { id: 16, name: "Solid Ankle-Length High-Rise Slouch Fit Jeans With Big Patch Pocket", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00014GREY_1.jpg?v=1740664395&width=1200", link: "/product16.html" },
// ];

// const Bottomwear = () => {
//   return (
//     <section className="container mb-5">
//       <div className="row g-4">
//         {bottomwearProducts.map((item) => (
//           <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
//             <a href={item.link} className="text-decoration-none text-dark">
//               <img src={item.image} alt={item.name} className="img-fluid" style={{ transition: "transform 0.3s ease" }} />
//               <p className="mt-2 mb-1 fw-medium">{item.name}</p>
//               <p className="text-muted">{item.price}</p>
//             </a>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Bottomwear;
import React from "react";
import { Link } from "react-router-dom";

export const bottomwearProducts = [
  { id: 1, name: "Straight Fit Full Length High Rise Light Wash Denim With Side Rivet Look Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WFJ00031MIDSTONE_1_f4acfba8-4b5c-499d-86aa-3668c722c52b.jpg?v=1741160069&width=1200" },
  { id: 2, name: "Overdyed Cargo With Street Look", price: "₹1,399.00", image: "https://styleunion.in/cdn/shop/files/WFJ00041BEIGE_1.jpg?v=1750689287&width=1200" },
  { id: 3, name: "Solid Full-Length Bootcut High Rise Jeans With Patch Pocket & Front Slit", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WFJ00012MIDSTONE_1.jpg?v=1749562480&width=1200" },
  { id: 4, name: "Highwaist Street Look Cargos", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00038BLACK_1.jpg?v=1749377919&width=1200" },
  { id: 5, name: "Slouch Fit High Rise Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/products/LFJ00109OFFWHITE_1.jpg?v=1740683853&width=1200" },
  { id: 6, name: "Full Length Fashion High Rise Solid Pant With Pockets", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWFP00019OLIVE_1.jpg?v=1752757933&width=1200" },
  { id: 7, name: "Flare Fit Knee Length Skirts", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/WSK00005BLACK_1.jpg?v=1740659913&width=1200" },
  { id: 8, name: "Tiered High Rise Skirt", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WSK00021BROWN_1.jpg?v=1753433166&width=1200" },
  { id: 9, name: "Solid High Rise Calf Length With Patch Pocket Detail Skirt", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WATHL00015SAGE_1.jpg?v=1741593904&width=1200" },
  { id: 10, name: "Flare Fit Floral Mid Rise Skirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/products/LSK00060BLUE_1_0d46a0a7-11e2-4880-8db8-a7dab86e8899.jpg?v=1740683788&width=1200" },
  { id: 11, name: "Regular Fit Solid Mid Rise Trousers", price: "₹899.00", image: "https://styleunion.in/cdn/shop/products/LT00110BEIGE_1.jpg?v=1744192478&width=1200" },
  { id: 12, name: "Smocked Crop Top With Lapel Collar Jacket Shrug", price: "₹450.00", image: "https://styleunion.in/cdn/shop/files/NET00157DARKBROWN_1.jpg?v=1755935767&width=1200" },
  { id: 13, name: "Woven Embroidered Palazzos", price: "₹700.00", image: "https://styleunion.in/cdn/shop/files/WPL00041OFFWHITE_2.jpg?v=1749378009&width=1200" },
  { id: 14, name: "Athleisure Parachute Pant", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/LSFB00093GREY_1.jpg?v=1747662428&width=1200" },
  { id: 15, name: "Above Ankle Solid Straight Fit Pants", price: "₹300.00", image: "https://styleunion.in/cdn/shop/files/ESPT00031LIGHTGREEN_2.jpg?v=1745491857&width=1200" },
  { id: 16, name: "Solid Ankle-Length High-Rise Slouch Fit Jeans With Big Patch Pocket", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00014GREY_1.jpg?v=1740664395&width=1200" },
];

const Bottomwear = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {bottomwearProducts.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/bottom/${item.id}`}
              className="text-decoration-none text-dark"
            >
              <img src={item.image} alt={item.name} className="img-fluid" style={{ transition: "transform 0.3s ease" }} />
              <p className="mt-2 mb-1 fw-medium">{item.name}</p>
              <p className="text-muted">{item.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Bottomwear;
