import React from "react";
import logo from "../assets/logo.png";

const LogoLoader = () => {
  return (
    <div className="w-16 h-16 flex items-center justify-center">
      <img
        src={logo}
        alt="FixFinder Logo"
        className="w-36 h-24 fade-in-out"
      />
    </div>
  );
};

export default LogoLoader;
