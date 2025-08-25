import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import BookRide from "./pages/BookRide";

function App() {
  return (
    <Router>
      <nav style={{
        padding: "1rem",
        background: "linear-gradient(90deg, #ffa751 0%, #ffe259 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>
        <Link to="/" style={{
          margin: "0 1.5rem",
          fontWeight: "bold",
          fontSize: "1.2rem",
          color: "#333",
          textDecoration: "none",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          background: "#ffe259"
        }}>Home</Link>
        <Link to="/about" style={{
          margin: "0 1.5rem",
          fontWeight: "bold",
          fontSize: "1.2rem",
          color: "#333",
          textDecoration: "none",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          background: "#ffe259"
        }}>About Us</Link>
        <Link to="/services" style={{
          margin: "0 1.5rem",
          fontWeight: "bold",
          fontSize: "1.2rem",
          color: "#333",
          textDecoration: "none",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          background: "#ffe259"
        }}>Services</Link>
        <Link to="/book" style={{
          margin: "0 1.5rem",
          fontWeight: "bold",
          fontSize: "1.2rem",
          color: "#333",
          textDecoration: "none",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          background: "#ffe259"
        }}>Book a Ride</Link>
        <Link to="/contact" style={{
          margin: "0 1.5rem",
          fontWeight: "bold",
          fontSize: "1.2rem",
          color: "#333",
          textDecoration: "none",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          background: "#ffe259"
        }}>Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/book" element={<BookRide />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;