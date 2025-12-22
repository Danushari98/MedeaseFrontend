import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx"; 
import Home from "./pages/Home.jsx";
import Book from "./pages/Book.jsx";
import BookAppointment from "./components/BookAppointment.jsx";
import Speciality from "./components/Speciality.jsx";
import HealthLibrary from "./components/HealthLibrary.jsx";
import Services from "./components/Services.jsx";
import InternationalPatients from "./components/InternationalPatients.jsx";
import Contact from "./components/Contact.jsx";
// import "./App.css";

export default function App() {
  return (
    <Router>
      {/* ✅ Navbar - Always visible on top */}
      <Navbar />

      {/* ✅ Main Page Content */}
      <div className="page-container" style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/book" element={<Book />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/speciality" element={<Speciality />} />
          <Route path="/healthlibrary" element={<HealthLibrary />} />
          <Route path="/services" element={<Services />} />
          <Route path="/internationalpatients" element={<InternationalPatients />} />
          <Route path="/contact" element={<Contact />} /> {/* ✅ Make sure this exists */}
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      {/* ✅ Footer - Always visible at bottom */}
      <Footer />
    </Router>
  );
}
