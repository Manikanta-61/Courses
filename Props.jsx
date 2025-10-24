import React from "react";
import Card from "./Card"; // ✅ Make sure Card.jsx exists in the same folder

function Props() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Props Example</h1>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Card title="Calculator App" description="Performs +, -, *, / operations." />
        <Card title="Profile Card" description="Displays user info using props." />
      </div>
    </div>
  );
}

export default Props;
