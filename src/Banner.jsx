import React from 'react'
import Slider from "react-slick";
import LoomAura1 from './assets/images/11.png'
import LoomAura2 from './assets/images/3.png'
import LoomAura3 from './assets/images/1.png'
import LoomAura4 from './assets/images/22.png'

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";


const Banner = () => {
  const carousel = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    fade:false
  };


  const images =[
    {
     src:LoomAura1,
     alt:"Fashion Banner 1",
    },
    {
    src:LoomAura2,
    alt:"Fashion Banner 2"

    },
     {
     src:LoomAura3 ,
     alt:"Fashion Banner 3"
    },
    {
    src:LoomAura4,
    alt:"Fashion Banner 4"
    },
     

  ]
  return (
<>
<Slider {...carousel}>
  {
   images.map((img,index)=>(
    <div key={index}>
    <img src={img.src} alt={img.alt} className="d-block w-100" ></img>
    </div>
   ))
  }

</Slider>
</>
  )
}

export default Banner


// import React from 'react';
// import Slider from "react-slick";
// import LoomAura1 from './assets/images/11.png';
// import LoomAura2 from './assets/images/3.png';
// import LoomAura3 from './assets/images/1.png';
// import LoomAura4 from './assets/images/11.png';
// import "slick-carousel/slick/slick.css"; 
// import "slick-carousel/slick/slick-theme.css";

// const Banner = () => {
//   const settings = {
//     dots: true,
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: true
//   };

//   const images = [
//     { src: LoomAura1, alt: "Fashion Banner 1" },
//     { src: LoomAura2, alt: "Fashion Banner 2" },
//     { src: LoomAura3, alt: "Fashion Banner 3" },
//     { src: LoomAura4, alt: "Fashion Banner 4" },
//     { src: "Brown Modern Fashion Presentation.jpg", alt: "Fashion Banner 5" }
//   ];

//   return (
//     <section className="banner-carousel container">
//       <Slider {...settings}>
//         {images.map((img, index) => (
//           <div key={index}>
//             <img src={img.src} alt={img.alt} className="d-block w-100" />
//           </div>
//         ))}
//       </Slider>
//     </section>
//   );
// };

// export default Banner;
