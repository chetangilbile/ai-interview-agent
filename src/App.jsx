import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx"; // Added the / after the dot
import Auth from "./pages/Auth.jsx"; // Added the / after the dot

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
    </Routes>
  );
}

export default App;