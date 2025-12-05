// app/listings/src/App.js
import React from "react";
import Home from "./Home";

function App() {
  return (
    <div className="App" style={{ padding: "1.5rem", color: "black" }}>
      <header>
        <h1>Blogging Platform</h1>
        <p>React frontend using the Express + MongoDB API</p>
      </header>
      <hr />
      <main>
        <Home />
      </main>
    </div>
  );
}

export default App;
