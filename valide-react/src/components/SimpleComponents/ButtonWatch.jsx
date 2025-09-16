import React from "react";
import "./ButtonWatch.css";
import { FaCaretRight } from "react-icons/fa6";

const ButtonWatch = () => {
  return (
    <div className="button-watch-container">
      <a href="https://www.youtube.com/watch?v=fY85ck-pI5c">
        <span>
          <FaCaretRight className="icon-right" />
        </span>
      </a>
      <a
        href="https://www.youtube.com/watch?v=fY85ck-pI5c"
        target="_blank"
        rel="noopener noreferrer"
        style={{ textDecoration: "none" }}
      >
        <p className="button-watch">Watch Promotion</p>
      </a>
    </div>
  );
};

export default ButtonWatch;
