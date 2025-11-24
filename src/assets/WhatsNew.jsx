import React from "react";
import { Link } from "react-router-dom";

const whatsNewItems = [
  {
    id: 1,
    title: "Multi Pocket Tinted Street Cargos",
    image:
      "https://styleunion.in/cdn/shop/files/WFJ00018MIDSTONE_1.jpg?v=1750689271&width=1200",
    route: "/bottom",
  },
  {
    id: 2,
    title: "Flare Fit Tropical Print High Rise Skirt",
    image:
      "https://styleunion.in/cdn/shop/files/YWSK00113OFFWHITE_1_ea7d2aa5-fc7a-49c7-a256-67928b7e8654.jpg?v=1743163069&width=1200",
    route: "/skirt",
  },
  {
    id: 3,
    title: "Patch Pocket Detail Co-Set",
    image:
      "https://styleunion.in/cdn/shop/files/WATHL00015SAGE_1.jpg?v=1741593904&width=1200",
    route: "/casual",
  },
  {
    id: 4,
    title: "Elevated Beige Co-Set",
    image:
      "https://styleunion.in/cdn/shop/files/YWFLT00200BEIGE_2.jpg?v=1754738547&width=1200",
    route: "/topwear",
  },
];

const WhatsNew = () => {
  return (
    <section className="container py-5">
      <h3 className="text-center mb-5 fw-bold">What's New</h3>
      <div className="row g-4">
        {whatsNewItems.map((item) => (
          <div key={item.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card new-card">
              <Link to={item.route} className="text-decoration-none text-dark">
                <img src={item.image} alt={item.title} />
                <p className="card-text mt-2">{item.title}</p>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <Link to="/explore" className="btn btn-dark">
          Explore <i className="bi bi-arrow-right ms-2"></i>
        </Link>
      </div>
    </section>
  );
};

export default WhatsNew;
