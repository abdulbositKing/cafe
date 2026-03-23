import React from "react";
import "./Button.css";

function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
}) {
  // variant: 'primary', 'secondary', 'danger', 'success'
  // size: 'sm', 'md', 'lg'

  return (
    <button
      type={type}
      className={`custom-btn btn-${variant} btn-${size}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
