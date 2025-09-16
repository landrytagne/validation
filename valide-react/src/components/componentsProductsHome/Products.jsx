import React, { useState } from "react";
import "./Products.css";
import { images } from "../../Autres/data";

const Products = ({ Character }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="products-content">
      <div className="image">
        <a
          href=""
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <img src={Character} alt="Produit1" />
        </a>
      </div>
      <div className="title">
        <a
          href="Headphones"
          className={isHovered ? "hovered" : ""}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          Headphones
        </a>
      </div>
    </div>
  );
};

export default Products;
