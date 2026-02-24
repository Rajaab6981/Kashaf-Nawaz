import React, { useState, useEffect } from "react";

function App() {
  const [login, setLogin] = useState(false);
  const [num, setNum] = useState(0);
  const [mode, setMode] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    console.log("Loaded...");
  }, []);

  const container = {
    background: mode ? "#333" : "#fafafa",
    color: mode ? "#fff" : "#000",
    minHeight: "100vh",
    padding: "40px",
    textAlign: "center"
  };

  return (
    <div style={container}>
      <h1>React Practice Panel</h1>

      <h2>{login ? "User Active" : "User Inactive"}</h2>
      <button onClick={() => setLogin(!login)}>Toggle Login</button>

      <hr />

      <h2>Clicks: {num}</h2>
      <button onClick={() => setNum(num + 1)}>Click</button>

      <hr />

      <button onClick={() => setMode(!mode)}>Theme Change</button>

      <hr />

      <input
        type="text"
        value={msg}
        placeholder="Feedback..."
        onChange={(e) => setMsg(e.target.value)}
      />
      <p>{msg}</p>
    </div>
  );
}

export default App;
