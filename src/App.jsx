import { useState } from "react";
import Navigation from "./components/Navigation";
import Body from "./components/Body";

import { SmitterContext } from "./utils/context.js";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navigation />
      <Body />
    </div>
  );
}

export default App;
