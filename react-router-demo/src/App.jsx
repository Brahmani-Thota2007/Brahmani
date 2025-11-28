import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import AboutUs from "./components/AboutUs";
import Login from "./components/Login";

function App() {
  return (
    <div>
      <h1>Vite + React Router Example</h1>
      <nav>
        <ul>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/about" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
