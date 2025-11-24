// import React from 'react'


// import React from 'react';
// import './Trend.css';

// const Trend = () => {
//   return (
//     <section className="trend-section">
//       <h3 className="trend-title">Trending in Western Wear</h3>
//       <div className="trend-row">

//         {/* Trend Item 1 */}
//         <div className="trend-col">
//           <div className="inner-trend">
//             <a href="#" className="trend-link">
//               <img src="https://styleunion.in/cdn/shop/files/WD00089BLACK_5_0a5baabd-98ef-4ae6-89ef-806bde916136.jpg?v=1749562518&width=1200" className="trend-img" alt="Moss & Melanga"/>
//               <h6>Moss & Melanga</h6>
//               <p>The color of the season</p>
//               <p><strong>+ Explore</strong></p>
//             </a>
//           </div>
//         </div>

//         {/* Trend Item 2 */}
//         <div className="trend-col">
//           <div className="inner-trend">
//             <a href="#" className="trend-link">
//               <img src="https://styleunion.in/cdn/shop/files/IT00032OFFWHITE_1_b45a4600-b3c7-46be-a277-b1f8019c57de.jpg?v=1750688752&width=1200" className="trend-img" alt="Woven"/>
//               <h6>Woven</h6>
//               <p>Staple in your wardrobe.</p>
//               <p><strong>+ Explore</strong></p>
//             </a>
//           </div>
//         </div>

//         {/* Trend Item 3 */}
//         <div className="trend-col">
//           <div className="inner-trend">
//             <a href="#" className="trend-link">
//               <img src="https://styleunion.in/cdn/shop/files/WTO00136CREAM_2.jpg?v=1753433222&width=1200" className="trend-img" alt="Mode Blocking"/>
//               <h6>Mode Blocking</h6>
//               <p>Your sofa-to-street look</p>
//               <p><strong>+ Explore</strong></p>
//             </a>
//           </div>
//         </div>

//         {/* Trend Item 4 */}
//         <div className="trend-col">
//           <div className="inner-trend">
//             <a href="#" className="trend-link">
//               <img src="https://styleunion.in/cdn/shop/files/LFJ00122OLIVE_1.jpg?v=1740671211&width=1200" className="trend-img" alt="Cargo Fit High Rise Jeans"/>
//               <h6>Cargo Fit High Rise Jeans</h6>
//               <p>Pockets full of attitude. That’s the cargo way.</p>
//               <p><strong>+ Explore</strong></p>
//             </a>
//           </div>
//         </div>

//         {/* Trend Item 5 */}
//         <div className="trend-col">
//           <div className="inner-trend">
//             <a href="#" className="trend-link">
//               <img src="https://styleunion.in/cdn/shop/files/WATHT00075OFFWHITE_1_4ac318dc-d6e7-4382-bddb-4422b24e83a1.jpg?v=1744034780&width=1200" className="trend-img" alt="Mode Blocking"/>
//               <h6>Mode Blocking</h6>
//               <p>Your sofa-to-street look</p>
//               <p><strong>+ Explore</strong></p>
//             </a>
//           </div>
//         </div>

//         {/* Trend Item 6 */}
//         <div className="trend-col">
//           <div className="inner-trend">
//             <a href="#" className="trend-link">
//               <img src="https://styleunion.in/cdn/shop/files/YWTO00201RED_2.jpg?v=1745492996&width=1200" className="trend-img" alt="Red Tops & Tees"/>
//               <h6>Red Tops & Tees</h6>
//               <p>Bold is the new basic</p>
//               <p><strong>+ Explore</strong></p>
//             </a>
//           </div>
//         </div>

//         {/* Trend Item 7 */}
//         <div className="trend-col">
//           <div className="inner-trend">
//             <a href="#" className="trend-link">
//               <img src="https://styleunion.in/cdn/shop/products/LGT00132DUSTYBLUE_1.jpg?v=1740685007&width=1200" className="trend-img" alt="Smart Daily Wear Tees"/>
//               <h6>Smart Daily Wear Tees</h6>
//               <p>Something new for every day</p>
//               <p><strong>+ Explore</strong></p>
//             </a>
//           </div>
//         </div>

//         {/* Trend Item 8 */}
//         <div className="trend-col">
//           <div className="inner-trend">
//             <a href="#" className="trend-link">
//               <img src="https://styleunion.in/cdn/shop/files/NET00127CAROBBROWN_1.jpg?v=1741593640&width=1200" className="trend-img" alt="Eco-Friendly Style"/>
//               <h6>Eco-Friendly Style</h6>
//               <p>Where ethics meet aesthetics</p>
//               <p><strong>+ Explore</strong></p>
//             </a>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Trend;
import React from "react";
import { Link } from "react-router-dom";

const trendItems = [
  {
    id: 1,
    title: "Moss & Melanga",
    subtitle: "The color of the season",
    image:
      "https://styleunion.in/cdn/shop/files/WD00089BLACK_5_0a5baabd-98ef-4ae6-89ef-806bde916136.jpg?v=1749562518&width=1200",
    route: "/dresses",
  },
  {
    id: 2,
    title: "Woven",
    subtitle: "Staple in your wardrobe",
    image:
      "https://styleunion.in/cdn/shop/files/IT00032OFFWHITE_1_b45a4600-b3c7-46be-a277-b1f8019c57de.jpg?v=1750688752&width=1200",
    route: "/topwear",
  },
  {
    id: 3,
    title: "Mode Blocking",
    subtitle: "Your sofa-to-street look",
    image:
      "https://styleunion.in/cdn/shop/files/WTO00136CREAM_2.jpg?v=1753433222&width=1200",
    route: "/crop",
  },
  {
    id: 4,
    title: "Cargo Fit High Rise Jeans",
    subtitle: "Pockets full of attitude. That’s the cargo way.",
    image:
      "https://styleunion.in/cdn/shop/files/LFJ00122OLIVE_1.jpg?v=1740671211&width=1200",
    route: "/bottom",
  },
  {
    id: 5,
    title: "Soft Modes",
    subtitle: "Sofa-to-street essentials",
    image:
      "https://styleunion.in/cdn/shop/files/WATHT00075OFFWHITE_1_4ac318dc-d6e7-4382-bddb-4422b24e83a1.jpg?v=1744034780&width=1200",
    route: "/casual",
  },
  {
    id: 6,
    title: "Red Tops & Tees",
    subtitle: "Bold is the new basic",
    image:
      "https://styleunion.in/cdn/shop/files/YWTO00201RED_2.jpg?v=1745492996&width=1200",
    route: "/tees",
  },
  {
    id: 7,
    title: "Smart Daily Wear Tees",
    subtitle: "Something new for every day",
    image:
      "https://styleunion.in/cdn/shop/products/LGT00132DUSTYBLUE_1.jpg?v=1740685007&width=1200",
    route: "/tees",
  },
  {
    id: 8,
    title: "Eco-Friendly Style",
    subtitle: "Where ethics meet aesthetics",
    image:
      "https://styleunion.in/cdn/shop/files/NET00127CAROBBROWN_1.jpg?v=1741593640&width=1200",
    route: "/topwear",
  },
];

const Trend = () => {
  return (
    <section className="trend-section">
      <h3 className="trend-title">Trending in Western Wear</h3>
      <div className="trend-row">
        {trendItems.map((item) => (
          <div key={item.id} className="trend-col">
            <div className="inner-trend">
              <Link to={item.route} className="trend-link">
                <img src={item.image} alt={item.title} className="trend-img" />
                <h6>{item.title}</h6>
                <p>{item.subtitle}</p>
                <p>
                  <strong>+ Explore</strong>
                </p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Trend;
