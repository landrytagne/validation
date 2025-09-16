import React from "react";
import "./Home.css";
import ButtonExploreNow from "../../components/SimpleComponents/ButtonExploreNow";
import ButtonWatch from "../../components/SimpleComponents/ButtonWatch";
import Slide from "../../components/SimpleComponents/Slide";
import Products from "../../components/componentsProductsHome/Products";
import { images } from "../../Autres/data";
import Service from "../../components/SimpleComponents/Service";

const Home = () => {
  return (
    <section className="container">
      <div className="explorer">
        <div className="gauche">
          <div className="entete">
            <h1>
              Get <span>Best Device</span>
              <br />
              Whith Lowest Price
            </h1>
            <p>
              iPad is a line of tablet computers designed, developed and <br />{" "}
              marketed by Apple Inc., which run the iOS and iPad OS mobile{" "}
              <br /> operating systems.{" "}
            </p>
          </div>
          <div className="fin">
            <div className="explorebtn">
              <ButtonExploreNow />
            </div>
            <div className="watch">
              <ButtonWatch />
            </div>
          </div>
        </div>
        <div className="droite">
          <Slide />
        </div>
      </div>
      <div className="products">
        <Products Character={images.image6} />
        <Products Character={images.image7} />
        <Products Character={images.image8} />
        <Products Character={images.image9} />
        <Products Character={images.image10} />
      </div>
      <div className="services">
        <Service/>
      </div>
    </section>
  );
};

export default Home;
