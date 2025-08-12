import React from "react";
import "./../Button/Button.css"; // Assuming you have a CSS file for styling the button
const Button = ({ text, variant }) => {
  return <button className={`btn ${variant}`}>{text}</button>;
};

export default Button;
