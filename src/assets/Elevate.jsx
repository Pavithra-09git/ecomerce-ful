import React from "react";
import { Link } from "react-router-dom";
import SummerDrs from "./images/summer-dresses.webp";
import Coord from "./images/coord.webp";
import athleisure from "./images/athleisure_d7ae3b94-8585-4d58-94f8-72ec900f0f53.webp";
import Betty from "./images/Betty.webp";

const Elevate = () => {
  return (
    <div>
      <section className="top-brand-section container">
        <h3 className="text-center">Elevate Your Wardrobe</h3>
        <div className="row g-4 justify-content-center">
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card top-brand-card">
              <Link to="/dresses">
                <img
                  src={SummerDrs}
                  className="card-img-top"
                  alt="Summer Dresses"
                />
              </Link>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card top-brand-card">
              <Link to="/topwear">
                <img src={Coord} className="card-img-top" alt="Co-ord Sets" />
              </Link>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card top-brand-card">
              <Link to="/crop">
                <img
                  src={athleisure}
                  className="card-img-top"
                  alt="Athleisure"
                />
              </Link>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card top-brand-card">
              <Link to="/shirts">
                <img
                  src={Betty}
                  className="card-img-top"
                  alt="Betty Collection"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Elevate;
