import React from 'react'
import { Link } from 'react-router-dom';

const Catergories = () => {
  return (
    <>
    <div>
      <section className="category-section container text-center">
  <h3>Categories to Bag</h3>
  <div className="category-scroll">

    
  {/* <div className="card category-card">
  <Link to="/crop">
    <img 
      src="https://styleunion.in/cdn/shop/files/YWTO00106LILAC_1.jpg?v=1740665254&width=1200" 
      alt="Crops" 
    />
  </Link>
  <div className="card-body">
    <h5 className="card-title">Crops</h5>
  </div>
</div> */}


        {/* Crops */}
        <div className="card category-card">
          <Link to="/crop">
            <img 
              src="https://styleunion.in/cdn/shop/files/YWTO00106LILAC_1.jpg?v=1740665254&width=1200" 
              alt="Crops" 
            />
          </Link>
          <div className="card-body">
            <h5 className="card-title">Crops</h5>
          </div>
        </div>

        {/* Dresses */}
        <div className="card category-card">
          <Link to="/dresses">
            <img src="https://styleunion.in/cdn/shop/files/WD00248BLACK_2.jpg?v=1752219244&width=800" alt="Dresses"/>
          </Link>
          <div className="card-body">
            <h5 className="card-title">Dresses</h5>
          </div>
        </div>

        {/* Shirts */}
        <div className="card category-card">
          <Link to="/shirts">
            <img src="https://styleunion.in/cdn/shop/files/YWSH00046SAGE_1_585e27a7-4ae0-44c7-8228-a0b4725a7f10.jpg?v=1740660254&width=1200" alt="Shirts"/>
          </Link>
          <div className="card-body">
            <h5 className="card-title">Shirts</h5>
          </div>
        </div>

        {/* Kurta & Kurt Set */}
        <div className="card category-card">
          <Link to="/kurta">
            <img src="https://styleunion.in/cdn/shop/files/EFK00245ROSE_1_06e3ea6b-7239-43c3-9819-b59a961a4bf8.jpg?v=1753803629&width=1200" alt="Kurta & Kurt Set"/>
          </Link>
          <div className="card-body">
            <h5 className="card-title">Kurta & Kurt Set</h5>
          </div>
        </div>

        {/* Tees */}
        <div className="card category-card">
          <Link to="/tees">
            <img src="https://styleunion.in/cdn/shop/files/YWGT00201RED_5.jpg?v=1749378426&width=1200" alt="Tees"/>
          </Link>
          <div className="card-body">
            <h5 className="card-title">Tees</h5>
          </div>
        </div>

        {/* Jeans */}
        <div className="card category-card">
          <Link to="/jeans">
            <img src="https://styleunion.in/cdn/shop/files/WFJ00031MIDSTONE_5_81f322ee-5098-4803-ac65-685428bcc0ce.jpg?v=1745221025&width=1200" alt="Jeans"/>
          </Link>
          <div className="card-body">
            <h5 className="card-title">Jeans</h5>
          </div>
        </div>

        {/* Skirt */}
        <div className="card category-card">
          <Link to="/skirt">
            <img src="https://styleunion.in/cdn/shop/files/YWSK00069SAND_5.jpg?v=1742929959&width=1200" alt="Skirt"/>
          </Link>
          <div className="card-body">
            <h5 className="card-title">Skirt</h5>
          </div>
        </div>

        {/* Casual Bottom Wear */}
        <div className="card category-card">
          <Link to="/casual">
            <img src="https://styleunion.in/cdn/shop/files/YWFP00033BROWN_1_4afd3503-7202-4642-b06f-43c9a610bd2a.jpg?v=1744100657&width=1200" alt="Casual Bottom Wear"/>
          </Link>
          <div className="card-body">
            <h5 className="card-title">Casual Bottom Wear</h5>
          </div>
        </div>

        {/* Jackets */}
        <div className="card category-card">
          <Link to="/jackets">
            <img src="https://styleunion.in/cdn/shop/files/WACT00043BLACK_2.jpg?v=1745492737&width=1200" alt="Jackets"/>
          </Link>
          <div className="card-body">
            <h5 className="card-title">Jackets</h5>
          </div>
        </div>

        {/* Shorts */}
        <div className="card category-card">
          <Link to="/shorts">
            <img src="https://styleunion.in/cdn/shop/products/LASO00038MIDSTONE_1.jpg?v=1740677699&width=1200" alt="Shorts"/>
          </Link>
          <div className="card-body">
            <h5 className="card-title">Shorts</h5>
          </div>
        </div>



  </div>
</section>
    </div>
    </>
  )
}

export default Catergories
