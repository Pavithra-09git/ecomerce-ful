import React from "react";
import { Link } from "react-router-dom";

const TeeeStyle = () => {
  return (
    <section className="promo-section container">
      <img
        src="https://styleunion.in/cdn/shop/files/graphic_banner_700_x_200_px_1.png?v=1724162510&width=1200"
        alt="Graphic Banner"
      />
      <h3>Tee Up Your Style</h3>
      <h6>
        Life is too short for boring tees.
        <br />
        Let the power of print take over!
      </h6>
      <Link to="/tees" className="btn btn-dark">
        Shop Collection
      </Link>
    </section>
  );
};

export default TeeeStyle;
