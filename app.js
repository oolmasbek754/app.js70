import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("black");
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([]);

  const increase = () => {
    const newCount = count + 1;
    setCount(newCount);
    updateState(newCount);
  };

  const decrease = () => {
    const newCount = count - 1;
    setCount(newCount);
    updateState(newCount);
  };

  const reset = () => {
    setCount(0);
    setColor("black");
    setMessage("Reset qilindi");
    setHistory([]);
  };

  const updateState = (value) => {
    setHistory([...history, value]);

    if (value > 10) {
      setColor("green");
      setMessage("10 dan oshdi!");
    } else if (value < 0) {
      setColor("red");
      setMessage("Manfiy son!");
    } else {
      setColor("black");
      setMessage("");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>

      <h2 style={{ color: color }}>{count}</h2>

      <div style={{ margin: "20px" }}>
        <button onClick={increase}>+</button>
        <button onClick={decrease} style={{ marginLeft: "10px" }}>
          -
        </button>
      </div>

      <button onClick={reset}>Reset</button>

      <p style={{ marginTop: "20px", fontWeight: "bold" }}>
        {message}
      </p>

      <h3>History</h3>
      <ul>
        {history.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
}
export default App;
