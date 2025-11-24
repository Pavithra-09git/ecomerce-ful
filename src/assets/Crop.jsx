import React from "react";
import { Link } from "react-router-dom";

export const cropProducts = [
  { id: 1, name: "Solid Short Sleeve Crop Shirt", price: "₹4199.00", image: "https://styleunion.in/cdn/shop/files/YWSH00081CREAM_1.jpg?v=1741594206&width=1200" },
  { id: 2, name: "Betty T-Shirt With Neck Ring Puller Zipper", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWTO00222WINE_1.jpg?v=1741594324&width=1200" },
  { id: 3, name: "Printed Tie-Up Neck Full Sleeve Crop Top", price: "₹650.00", image: "https://styleunion.in/cdn/shop/files/YWTO00084BROWN_1.jpg?v=1741594301&width=1200" },
  { id: 4, name: "Round Neck Short Sleeve Tie Up Detail At Front And Ruffle At Bottom Crop Top", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWTO00291LIGHTPINK_1.jpg?v=1742930002&width=1200" },
  { id: 5, name: "Slim Fit Printed Crop Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/ET00026RED_2.jpg?v=1755935961&width=1200" },
  { id: 6, name: "Slim Fit Printed Square Neck Smock Pattern Crop Top", price: "₹399.00", image: "https://styleunion.in/cdn/shop/files/YWTO00236BLUE_5.jpg?v=1746422481&width=1200" },
  { id: 7, name: "Fitted Striped Polo Neck Betty Partial Zipper Opening T-Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWET00051DUSTYROSE_1.jpg?v=1754739326&width=1200" },
  { id: 8, name: "Regular Fit Solid Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/YWSH00037LIGHTBLUE_1.jpg?v=1740666238&width=1200" },
  { id: 9, name: "Betty Round Neck Fashion Tee With Chevron Pattern", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWFT00255OFFWHITE_1.jpg?v=1750689355&width=1200" },
  { id: 10, name: "Printed High Neck Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WTO00159BROWN_2.jpg?v=1753856981&width=1200" },
  { id: 11, name: "Band Collar Printed Flared Short Kurta", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/ESHK00033ARCTICBLUE_1.jpg?v=1755935914&width=1200" },
  { id: 12, name: "Smocked Crop Top With Lapel Collar Jacket Shrug", price: "₹450.00", image: "https://styleunion.in/cdn/shop/files/NET00157DARKBROWN_1.jpg?v=1755935767&width=1200" },
  { id: 13, name: "Structured Short Sleeve Floral Knit Shirty", price: "₹400.00", image: "https://styleunion.in/cdn/shop/files/YWSH00124DUSTYPINK_1.jpg?v=1742929934&width=1200" },
  { id: 14, name: "Printed Full Sleeve Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/WSH00114OFFWHITE_1.jpg?v=1741594008&width=1200" },
  { id: 15, name: "Structured Square Neck Pleasant Sleeve Knit Top", price: "₹500.00", image: "https://styleunion.in/cdn/shop/files/WTO00080BLACK_2_7634dd5d-65ac-4d0c-b734-f9b9e7086422.jpg?v=1740662655&width=1200" },
  { id: 16, name: "Full Front Button Placket Peter Pan Collar With Ruffle Trim Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WSH00063SAGEGREEN_5.jpg?v=1750751908&width=1200" },
];

const Crop = () => {
  return (
    <section className="container mb-5 mt-5">
      <div className="row g-4">
        {cropProducts.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/crop/${item.id}`}
              className="text-decoration-none text-dark"
            >
              <img src={item.image} alt={item.name} className="img-fluid" />
              <p className="mt-2 mb-1 fw-medium">{item.name}</p>
              <p className="text-muted">{item.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Crop;
