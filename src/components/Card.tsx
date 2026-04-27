import React from "react";

// Props for the Card — title and type are required
export interface CardProps {
  title: string;
  type: "green" | "white" | "black";
  imageUrl?: string;
  description?: string;
  footer?: React.ReactNode; // typically a Button
  children?: React.ReactNode; // where Badges live
}

// Maps each card type to its CSS modifier
const typeClass: Record<CardProps["type"], string> = {
  green: "card-green",
  white: "card-white",
  black: "card-black",
};

const Card: React.FC<CardProps> = ({
  title,
  type,
  imageUrl,
  description,
  footer,
  children,
}) => {
  return (
    <article className={`card ${typeClass[type]}`}>
      {/* Optional header image */}
      {imageUrl && (
        <div className="card-image">
          <img src={imageUrl} alt={title} />
        </div>
      )}

      <div className="card-body">
        {/* Badge slot — children are rendered at the top */}
        {children && <div className="card-badges">{children}</div>}

        <h3 className="card-title">{title}</h3>

        {description && <p className="card-description">{description}</p>}
      </div>

      {/* Footer slot — usually holds a Button */}
      {footer && <div className="card-footer">{footer}</div>}
    </article>
  );
};

export default Card;
