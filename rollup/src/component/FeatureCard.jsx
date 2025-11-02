import React from "react";

 function FeatureCard({ icon, title, description, linkText, linkUrl }) {
  return (
    <div className="card">
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <a href={linkUrl}>{linkText} →</a>
    </div>
  );
}

export default FeatureCard;
