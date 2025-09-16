import React from "react";
import { CiSearch } from "react-icons/ci";
import "./Serach.css";

const Serach = () => {
  return (
    <div className="search-bar">
      <input type="text" placeholder="Search ..." />
      <CiSearch className="search-icon" />
    </div>
  );
};

export default Serach;
