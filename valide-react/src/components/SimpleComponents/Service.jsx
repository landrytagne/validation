import React from "react";
import "./Service.css";
import ButtonExploreNow from "./ButtonExploreNow";

const Service = () => {
  return (
    <div className="services-content">
      <div className="first-service-content">
        <p>TABLETS</p>
        <h1>
          Apple <br /> iPad Air
        </h1>
        <p>
          iPad is a line of tablet computers <br /> designed, developed and{" "}
          <br />
          marketed by Apple Inc., which <br /> run the iOS and iPad OS mobile{" "}
          <br />
          operating systems.
        </p>
        <div className="export">
          <ButtonExploreNow />
        </div>
      </div>
      <div className="second-service-content">
        <p>SMART</p>
        <h1>
          Apple <br /> Watch
        </h1>
        <p>
          Apple Watch is a line of <br /> smartwatches produced by <br />
          Apple Inc. It incorporates fitness
          <br /> tracking, health-oriented <br />
          capabilities.
        </p>
        <div className="export">
          <ButtonExploreNow />
        </div>
      </div>
    </div>
  );
};

export default Service;
