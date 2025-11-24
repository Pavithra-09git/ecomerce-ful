import React from "react";
import { Link } from "react-router-dom";

export const jackets = [
  { id: 1, name: "Athleisure Jacket With Frontal Zipper And Patch Pockets", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/LSAT00044GREY_1.jpg?v=1747662418&width=1200" },
  { id: 2, name: "Hoodie Full Sleeve Solid Altheisure Crop Jacket", price: "₹899.00", image: "https://cdn.shopify.com/s/files/1/0623/4754/2777/files/WATHT00035BROWN_1_500x.jpg?v=1755082380" },
  { id: 3, name: "Turtle Neck Full Sleeve Zipper Closure Solid Jacket", price: "₹1,299.00", image: "https://styleunion.in/cdn/shop/files/WACT00043BLACK_1.jpg?v=1745492737&width=1200" },
  { id: 4, name: "Solid Full Sleeve Mock Neck Zipper Opening Top", price: "₹799.00", image: "https://styleunion.in/cdn/shop/files/YWTO00053SAGELEAF_1.jpg?v=1741594293&width=1200" },
  { id: 5, name: "Printed Tie-Up Neck Full Sleeve Crop Top", price: "₹650.00", image: "https://styleunion.in/cdn/shop/files/YWTO00084BROWN_1.jpg?v=1741594301&width=1200" },
  { id: 6, name: "Structured Square Neck Pleasant Sleeve Knit Top", price: "₹500.00", image: "https://styleunion.in/cdn/shop/files/WTO00080BLACK_2_7634dd5d-65ac-4d0c-b734-f9b9e7086422.jpg?v=1740662655&width=1200" },
  { id: 7, name: "Full Front Button Placket Peter Pan Collar With Ruffle Trim Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/WSH00063SAGEGREEN_5.jpg?v=1750751908&width=1200" },
  { id: 8, name: "Round Neck Short Sleeve Tie Up Detail At Front And Ruffle At Bottom Crop Top", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWTO00291LIGHTPINK_1.jpg?v=1742930002&width=1200" },
  { id: 9, name: "Slim Fit Printed Crop Top", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/ET00026RED_2.jpg?v=1755935961&width=1200" },
  { id: 10, name: "Slim Fit Printed Square Neck Smock Pattern Crop Top", price: "₹399.00", image: "https://styleunion.in/cdn/shop/files/YWTO00236BLUE_5.jpg?v=1746422481&width=1200" },
  { id: 11, name: "Fitted Striped Polo Neck Betty Partial Zipper Opening T-Shirt", price: "₹499.00", image: "https://styleunion.in/cdn/shop/files/YWET00051DUSTYROSE_1.jpg?v=1754739326&width=1200" },
  { id: 12, name: "Regular Fit Solid Shirt", price: "₹599.00", image: "https://styleunion.in/cdn/shop/files/YWSH00037LIGHTBLUE_1.jpg?v=1740666238&width=1200" },
];

const JacketsSection = () => {
  return (
    <section className="container mb-5">
      <div className="row g-4">
        {jackets.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link
              to={`/product/jackets/${item.id}`}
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

export default JacketsSection;
