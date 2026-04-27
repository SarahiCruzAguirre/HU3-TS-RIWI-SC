import React from "react";

// All accepted props for the Button — only text is required
export interface ButtonProps {
  text: string;
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onClick?: () => void;
}

// Maps each size to a CSS class
const sizeClass: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "btn-sm",
  md: "btn-md",
  lg: "btn-lg",
};

// Maps each variant to a CSS class
const variantClass: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  danger: "btn-danger",
};

const Button: React.FC<ButtonProps> = ({
  text,
  variant = "primary",   // default variant
  size = "md",           // default size
  disabled = false,
  loading = false,
  leftIcon,
  rightIcon,
  onClick,
}) => {
  return (
    <button
      className={`btn ${variantClass[variant]} ${sizeClass[size]} ${loading ? "btn-loading" : ""}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {/* Left icon slot */}
      {leftIcon && !loading && <span className="btn-icon">{leftIcon}</span>}

      {/* Spinner shown during loading state */}
      {loading && <span className="spinner" />}

      <span>{text}</span>

      {/* Right icon slot */}
      {rightIcon && !loading && <span className="btn-icon">{rightIcon}</span>}
    </button>
  );
};

export default Button;
