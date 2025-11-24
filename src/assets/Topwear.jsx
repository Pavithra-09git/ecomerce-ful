// import React from "react";

// const topwearProducts = [
//   { id: 1, name: "Tank Top - Solid - Regular Fit", price: "₹199.00", image: "https://styleunion.in/cdn/shop/products/LETE00018BLACK_1_4e9de902-2ccb-4b5c-a746-a9395026adce.jpg?v=1740726254&width=1200", link: "/product1.html" },
//   { id: 2, name: "Band Neck Short Length Flared Full Sleeve Relaxed Fit Embroidered Top", price: "₹399.00", image: "https://styleunion.in/cdn/shop/files/IT00043OFFWHITE_1_05391812-df2e-4411-a803-7ce95dc3de14.jpg?v=1744058451&width=1200", link: "/product2.html" },
//   { id: 3, name: "Solid Round Neck Pleated Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WTO00121OLIVE_1.jpg?v=1755082413&width=1200", link: "/product3.html" },
//   { id: 4, name: "Textured Square Neck Slim Fit Crop Top", price: "₹299.00", image: "https://styleunion.in/cdn/shop/files/YWTO00301CREAM_1.jpg?v=1754738573&width=1200", link: "/product4.html" },
//   { id: 5, name: "Slim Fit Printed Crop Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/ET00026RED_2.jpg?v=1755935961&width=1200", link: "/product5.html" },
//   { id: 6, name: "Embroidered Yoke V Neck Alia Cut Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/IT00089BLACK_1.jpg?v=1754738468&width=1200", link: "/product6.html" },
//   { id: 7, name: "Betty Short Sleeve Top", price: "₹299.00", image: "https://styleunion.in/cdn/shop/files/YWTO00230WALNUT_5.jpg?v=1752568182&width=1200", link: "/product7.html" },
//   { id: 8, name: "V-Neck Below Knee Three-Fourth Sleeve Flared Printed Kurta", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/EFK00113DUSTYPEACH_1_8c4c8aba-7640-43ae-8228-475be62bda9a.jpg?v=1746471601&width=1200", link: "/product8.html" },
//   { id: 9, name: "Embroidered Round Neck Knee Length Three-Fourth Sleeve Straight Fit Kurta", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/EEST00236BLACK_1.jpg?v=1745491776&width=1200", link: "/product9.html" },
//   { id: 10, name: "Printed High Neck Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WTO00159BROWN_2.jpg?v=1753856981&width=1200", link: "/product10.html" },
//   { id: 11, name: "Band Collar Printed Flared Short Kurta", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/ESHK00033ARCTICBLUE_1.jpg?v=1755935914&width=1200", link: "/product11.html" },
//   { id: 12, name: "Smocked Crop Top With Lapel Collar Jacket Shrug", price: "₹450.00", image: "https://styleunion.in/cdn/shop/files/NET00157DARKBROWN_1.jpg?v=1755935767&width=1200", link: "/product12.html" },
//   { id: 13, name: "Structured Short Sleeve Floral Knit Shirty", price: "₹400.00", image: "https://styleunion.in/cdn/shop/files/YWSH00124DUSTYPINK_1.jpg?v=1742929934&width=1200", link: "/product13.html" },
//   { id: 14, name: "Printed Full Sleeve Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/WSH00114OFFWHITE_1.jpg?v=1741594008&width=1200", link: "/product14.html" },
//   { id: 15, name: "Structured Square Neck Pleasant Sleeve Knit Top", price: "₹500.00", image: "https://styleunion.in/cdn/shop/files/WTO00080BLACK_2_7634dd5d-65ac-4d0c-b734-f9b9e7086422.jpg?v=1740662655&width=1200", link: "/product15.html" },
//   { id: 16, name: "Full Front Button Placket Peter Pan Collar With Ruffle Trim Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WSH00063SAGEGREEN_5.jpg?v=1750751908&width=1200", link: "/product16.html" },
// ];

// const Topwear = () => {
//   return (
//     <section className="container mb-5">
//       <div className="row g-4">
//         {topwearProducts.map((item) => (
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

// export default Topwear;
import React from "react";
import { Link } from "react-router-dom";

export const topwearProducts = [
  { id: 1, name: "Tank Top - Solid - Regular Fit", price: "₹199.00", image: "https://styleunion.in/cdn/shop/products/LETE00018BLACK_1_4e9de902-2ccb-4b5c-a746-a9395026adce.jpg?v=1740726254&width=1200" },
  { id: 2, name: "Band Neck Short Length Flared Full Sleeve Relaxed Fit Embroidered Top", price: "₹399.00", image: "https://styleunion.in/cdn/shop/files/IT00043OFFWHITE_1_05391812-df2e-4411-a803-7ce95dc3de14.jpg?v=1744058451&width=1200" },
  { id: 3, name: "Solid Round Neck Pleated Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WTO00121OLIVE_1.jpg?v=1755082413&width=1200" },
  { id: 4, name: "Textured Square Neck Slim Fit Crop Top", price: "₹299.00", image: "https://styleunion.in/cdn/shop/files/YWTO00301CREAM_1.jpg?v=1754738573&width=1200" },
  { id: 5, name: "Slim Fit Printed Crop Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/ET00026RED_2.jpg?v=1755935961&width=1200" },
  { id: 6, name: "Embroidered Yoke V Neck Alia Cut Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/IT00089BLACK_1.jpg?v=1754738468&width=1200" },
  { id: 7, name: "Betty Short Sleeve Top", price: "₹299.00", image: "https://styleunion.in/cdn/shop/files/YWTO00230WALNUT_5.jpg?v=1752568182&width=1200" },
  { id: 8, name: "V-Neck Below Knee Three-Fourth Sleeve Flared Printed Kurta", price: "₹699.00", image: "https://styleunion.in/cdn/shop/files/EFK00113DUSTYPEACH_1_8c4c8aba-7640-43ae-8228-475be62bda9a.jpg?v=1746471601&width=1200" },
  { id: 9, name: "Embroidered Round Neck Knee Length Three-Fourth Sleeve Straight Fit Kurta", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/EEST00236BLACK_1.jpg?v=1745491776&width=1200" },
  { id: 10, name: "Printed High Neck Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WTO00159BROWN_2.jpg?v=1753856981&width=1200" },
  { id: 11, name: "Band Collar Printed Flared Short Kurta", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/ESHK00033ARCTICBLUE_1.jpg?v=1755935914&width=1200" },
  { id: 12, name: "Smocked Crop Top With Lapel Collar Jacket Shrug", price: "₹450.00", image: "https://styleunion.in/cdn/shop/files/NET00157DARKBROWN_1.jpg?v=1755935767&width=1200" },
  { id: 13, name: "Structured Short Sleeve Floral Knit Shirty", price: "₹400.00", image: "https://styleunion.in/cdn/shop/files/YWSH00124DUSTYPINK_1.jpg?v=1742929934&width=1200" },
  { id: 14, name: "Printed Full Sleeve Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/WSH00114OFFWHITE_1.jpg?v=1741594008&width=1200" },
  { id: 15, name: "Structured Square Neck Pleasant Sleeve Knit Top", price: "₹500.00", image: "https://styleunion.in/cdn/shop/files/WTO00080BLACK_2_7634dd5d-65ac-4d0c-b734-f9b9e7086422.jpg?v=1740662655&width=1200" },
  { id: 16, name: "Full Front Button Placket Peter Pan Collar With Ruffle Trim Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WSH00063SAGEGREEN_5.jpg?v=1750751908&width=1200" },
];

const Topwear = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {topwearProducts.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/topwear/${item.id}`}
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

export default Topwear;
