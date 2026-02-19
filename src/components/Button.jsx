import React from "react";

const Button = ({ btnTxt, className }) => {
  return (
    <button
      className={`px-3 py-2 rounded-2xl text-white ${className}`}>
      {btnTxt}
    </button>
  );
};

export default Button;
