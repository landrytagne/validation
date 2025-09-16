import React from "react";
import "./ButtonExploreNow.css";
import { FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";
const ButtonExploreNow = () => {
  return (
    <Link to="/Shop">
      <a className="animated-button">
        <span>Explore Now</span>
        <span className="icon-container">
          <FaChevronRight className="icon" />
        </span>
      </a>
    </Link>
  );
};

export default ButtonExploreNow;
