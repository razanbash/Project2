import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./componants/navBar";
import Home from "./componants/home";
import About from "./componants/about";
import Services from "./componants/services";
import Purchase from "./componants/purchase";
import Contact from "./componants/contact";
import Details from "./componants/details";
import Footer from "./componants/footer";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/about" Component={About} />
        <Route path="/services" Component={Services} />
        <Route path="/purchase" Component={Purchase}  />
        <Route path="/contact"  Component={Contact} />
        <Route path="/details" Component={Details} />
      </Routes>
      <Footer />
    </Router>
     
  );
}

export default App;