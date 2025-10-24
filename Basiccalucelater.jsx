import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      // eslint-disable-next-line no-eval
      setInput(eval(input).toString());
    } catch (error) {
      setInput("Error");
    }
  };

  return (
    <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React Calculator</h1>
      <div
        style={{
          margin: "20px auto",
          width: "220px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "10px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <input
          type="text"
          value={input}
          readOnly
          style={{
            width: "100%",
            height: "30px",
            textAlign: "right",
            marginBottom: "10px",
          }}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "5px",
          }}
        >
          {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","+","="].map((val) => (
            <button
              key={val}
              onClick={() => (val === "=" ? calculate() : handleClick(val))}
              style={{ padding: "10px", fontSize: "18px" }}
            >
              {val}
            </button>
          ))}
          <button
            onClick={clearInput}
            style={{
              gridColumn: "span 4",
              backgroundColor: "red",
              color: "white",
              padding: "10px",
              fontSize: "18px",
            }}
          >
            C
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
