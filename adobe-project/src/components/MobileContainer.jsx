import React from "react";

const MobileContainer = ({ title, children }) => {
  return (
    <div className="wrapper">

      {/* TOP NAVBAR */}
      <div className="top-navbar">
        <span className="nav-title">devtask &gt; {title}</span>
      </div>

      <div className="mobile-screen">
        {children}
      </div>

      {/* BOTTOM NAVIGATION */}
      <div className="bottom-nav">
        <span className="home-icon">🏠</span>

        <div className="nav-pages">
          <span>&lt;</span>
          <span>1 of 4</span>
          <span>&gt;</span>
        </div>
      </div>

    </div>
  );
};

export default MobileContainer;