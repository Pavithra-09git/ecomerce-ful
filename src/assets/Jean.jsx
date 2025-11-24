// import React from "react";

// const jeans = [
//   { id: 1, name: "Slouch Fit High Rise Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/products/LFJ00109OFFWHITE_1.jpg?v=1740683853&width=1200", link: "/product1.html" },
//   { id: 2, name: "Frilled Highwaist Bootcut Jeans", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00022MIDSTONE_1.jpg?v=1752219309&width=1200", link: "/product2.html" },
//   { id: 3, name: "Cargo Fit Full Length High Rise Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WFJ00006BROWN_1_50611905-141d-496f-843d-5a6fcc8d0f39.jpg?v=1740665423&width=1200", link: "/product3.html" },
//   { id: 4, name: "Cargo Fit Full Length High Rise Jeans", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WFJ00008BLACK_2.jpg?v=1749562482&width=800", link: "/product4.html" },
//   { id: 5, name: "Solid Full-Length High-Rise Cargo Fit Jeans", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WFJ00008BLACK_2.jpg?v=1749562482&width=800", link: "/product5.html" },
//   { id: 6, name: "Straight Fit Full Length High Rise Light Wash Denim With Side Rivet Look Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WFJ00031MIDSTONE_1_f4acfba8-4b5c-499d-86aa-3668c722c52b.jpg?v=1741160069&width=1200", link: "/product6.html" },
//   { id: 7, name: "Overdyed Cargo With Street Look", price: "₹1,399.00", image: "https://styleunion.in/cdn/shop/files/WFJ00041BEIGE_1.jpg?v=1750689287&width=1200", link: "/product7.html" },
//   { id: 8, name: "Solid Full-Length Bootcut High Rise Jeans With Patch Pocket & Front Slit", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WFJ00012MIDSTONE_1.jpg?v=1749562480&width=1200", link: "/product8.html" },
//   { id: 9, name: "Highwaist Street Look Cargos", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00038BLACK_1.jpg?v=1749377919&width=1200", link: "/product9.html" },
//   { id: 10, name: "Cargo Fit High Rise Jeans", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/LFJ00122MIDSTONE_2_750f6d20-c846-4b99-b797-0fbfa88fd4b0.jpg?v=1740671211&width=800", link: "/product10.html" },
//   { id: 11, name: "Slim Fit Low Rise Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WFJ00001INDIGO_1.jpg?v=1740669658&width=1200", link: "/product11.html" },
//   { id: 12, name: "Solid Ankle-Length High-Rise Slouch Fit Jeans With Big Patch Pocket", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00014GREY_1.jpg?v=1740664395&width=1200", link: "/product12.html" },
// ];

// const Jeans = () => {
//   return (
//     <section className="container mb-5">
//       <div className="row g-4">
//         {jeans.map((jean) => (
//           <div key={jean.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
//             <a href={jean.link} className="text-decoration-none text-dark">
//               <img
//                 src={jean.image}
//                 alt={jean.name}
//                 className="img-fluid"
//                 style={{ transition: "transform 0.3s ease" }}
//               />
//               <p className="mt-2 mb-1 fw-medium">{jean.name}</p>
//               <p className="text-muted">{jean.price}</p>
//             </a>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Jeans;

import React from "react";
import { Link } from "react-router-dom";

export const jeans = [
  { id: 1, name: "Slouch Fit High Rise Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/products/LFJ00109OFFWHITE_1.jpg?v=1740683853&width=1200" },
  { id: 2, name: "Frilled Highwaist Bootcut Jeans", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00022MIDSTONE_1.jpg?v=1752219309&width=1200" },
  { id: 3, name: "Cargo Fit Full Length High Rise Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WFJ00006BROWN_1_50611905-141d-496f-843d-5a6fcc8d0f39.jpg?v=1740665423&width=1200" },
  { id: 4, name: "Cargo Fit Full Length High Rise Jeans", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/WFJ00008BLACK_2.jpg?v=1749562482&width=800" },
  { id: 5, name: "Solid Full-Length High-Rise Cargo Fit Jeans", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WFJ00008BLACK_2.jpg?v=1749562482&width=800" },
  { id: 6, name: "Straight Fit Full Length High Rise Light Wash Denim With Side Rivet Look Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WFJ00031MIDSTONE_1_f4acfba8-4b5c-499d-86aa-3668c722c52b.jpg?v=1741160069&width=1200" },
  { id: 7, name: "Overdyed Cargo With Street Look", price: "₹1,399.00", image: "https://styleunion.in/cdn/shop/files/WFJ00041BEIGE_1.jpg?v=1750689287&width=1200" },
  { id: 8, name: "Solid Full-Length Bootcut High Rise Jeans With Patch Pocket & Front Slit", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/WFJ00012MIDSTONE_1.jpg?v=1749562480&width=1200" },
  { id: 9, name: "Highwaist Street Look Cargos", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00038BLACK_1.jpg?v=1749377919&width=1200" },
  { id: 10, name: "Cargo Fit High Rise Jeans", price: "₹899.00", image: "https://styleunion.in/cdn/shop/files/LFJ00122MIDSTONE_2_750f6d20-c846-4b99-b797-0fbfa88fd4b0.jpg?v=1740671211&width=800" },
  { id: 11, name: "Slim Fit Low Rise Jeans", price: "₹999.00", image: "https://styleunion.in/cdn/shop/files/WFJ00001INDIGO_1.jpg?v=1740669658&width=1200" },
  { id: 12, name: "Solid Ankle-Length High-Rise Slouch Fit Jeans With Big Patch Pocket", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WFJ00014GREY_1.jpg?v=1740664395&width=1200" },
];

const Jeans = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {jeans.map((jean) => (
          <div key={jean.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/jeans/${jean.id}`}
              className="text-decoration-none text-dark"
            >
              <img
                src={jean.image}
                alt={jean.name}
                className="img-fluid"
                style={{ transition: "transform 0.3s ease" }}
              />
              <p className="mt-2 mb-1 fw-medium">{jean.name}</p>
              <p className="text-muted">{jean.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Jeans;
