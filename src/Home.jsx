import React from 'react'
import Catergories from "./assets/Catergories";
import Elevate from "./assets/Elevate";
import WhatsNew from "./assets/WhatsNew";
import TeeeStyle from "./assets/TeeeStyle";
import Trend from "./assets/Trend";
import Banner from "./Banner";
import CategoryGridSection from "./components/CategoryGridSection";

const Home = () => {
  return (
    <div>
        <Banner/>
       <Catergories/>
       <CategoryGridSection categorySlug="dresses" title="Dresses We Love" />
       <CategoryGridSection categorySlug="topwear" title="Topwear Staples" />
       <Elevate/>
       <CategoryGridSection categorySlug="bottom" title="Bottomwear Essentials" />
       <CategoryGridSection categorySlug="jeans" title="Denim Edit" />
       <WhatsNew/>
       <TeeeStyle/>
       <Trend/>
       <CategoryGridSection categorySlug="casual" title="Lounge Staples" />
    </div>
  )
}

export default Home
