import React from "react";
import Navbar from "./sections/Navbar.jsx";

function App() {
  return (
    <div className="relative w-screen min-h-screen overflow-x-auto">
      <Navbar />
      <section id="home"  className="min-h-screen" />
      <section  id="services" className="min-h-screen bg-amber-300" />
    </div>
  );
}

export default App;
