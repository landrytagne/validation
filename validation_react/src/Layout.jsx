import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";

const Layout = () => {
  return (
    <div>
      <Navbar />
      <Outlet /> {/* Ceci sera remplacé par le contenu de la route actuelle */}
    </div>
  );
};

export default Layout;
