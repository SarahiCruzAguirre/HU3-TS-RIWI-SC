import React from "react";

// Props for the Badge — label is required, the rest are optional
export interface BadgeProps {
  label: string;
  status?: "success" | "warning" | "info" | "error" | "neutral";
  icon?: React.ReactNode;
}

// Each status maps to a CSS modifier class
const statusClass: Record<NonNullable<BadgeProps["status"]>, string> = {
  success: "badge-success",
  warning: "badge-warning",
  info:    "badge-info",
  error:   "badge-error",
  neutral: "badge-neutral",
};

const Badge: React.FC<BadgeProps> = ({
  label,
  status = "neutral", // default status
  icon,
}) => {
  return (
    <span className={`badge ${statusClass[status]}`}>
      {/* Optional icon displayed before the label */}
      {icon && <span className="badge-icon">{icon}</span>}
      {label}
    </span>
  );
};

export default Badge;
