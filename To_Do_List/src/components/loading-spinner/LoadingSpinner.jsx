import React from "react";
import "./LoadingSpinner.css";

const LoadingSpinner = ({ size = "medium", color = "primary" }) => {
  return (
    <div
      className={`spinner spinner__${size} spinner__${color}`}
      aria-label="Loading"
      role="status"
    >
      <div className="spinner__inner"></div>
    </div>
  );
};

export default LoadingSpinner;
