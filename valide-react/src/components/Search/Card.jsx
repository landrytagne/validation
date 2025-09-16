import React from "react";
import "./Card.css";
import { CiShoppingCart } from "react-icons/ci";
const Card = () => {
  return (
    <div className="card-bar">
      <CiShoppingCart className="card-icon" />
    </div>
  );
};

export default Card;
