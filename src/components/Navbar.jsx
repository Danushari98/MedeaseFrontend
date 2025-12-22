import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>MEDEASE</h2>
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/speciality">Speciality</Link></li>
        <li><Link to="/healthlibrary">Health Library</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/internationalpatients">International Patients</Link></li>
        <li><Link to="/book">Book Appointment</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>
    </nav>
  );
}
