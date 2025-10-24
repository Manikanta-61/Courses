import React from "react";

function Card({ title, description }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "10px",
        padding: "10px",
        margin: "10px",
        backgroundColor: "#f9f9f9",
        width: "250px",
      }}
    >
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Card;
