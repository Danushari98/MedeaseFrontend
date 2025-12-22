import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import dr from "../assets/image 6.jpg";
import hospital1 from "../assets/hospital 1.jpg";
import hospital2 from "../assets/hospital 2.jpg";
import hospital3 from "../assets/hospital 3.jpg";
import hospital4 from "../assets/Canteen.webp";
import hospital5 from "../assets/hospital 6.jpg";
import bg from "../assets/bg10.png";

export default function Home() {
  return (
    <div
      className="home-container"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Welcome to <span className="highlight">MedEase</span>
          </h1>
          <p>
            Your trusted healthcare partner, providing world-class medical
            services with compassion, precision, and care.
          </p>

          <div className="hero-buttons">
            <Link to="/book" className="btn-primary">
              Book Appointment
            </Link>
            <Link to="/services" className="btn-secondary">
              Explore Services
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img src={dr} alt="Doctor" className="doctor-image" />
        </div>
      </section>

      {/* Speciality Section */}
      <section className="specialities">
        <h2>Our Specialities</h2>
        <div className="speciality-grid">
          <div className="speciality-card">Cardiology</div>
          <div className="speciality-card">Neurology</div>
          <div className="speciality-card">Orthopedics</div>
          <div className="speciality-card">Pediatrics</div>
          <div className="speciality-card">Dermatology</div>
          <div className="speciality-card">ENT</div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="gallery-section">
        <h2>Our Care in Action</h2>
        <div className="gallery-grid">
          <img src={hospital1} alt="Hospital 1" />
          <img src={hospital2} alt="Hospital 2" />
          <img src={hospital3} alt="Hospital 3" />
          <img src={hospital4} alt="Hospital 4" />
          <img src={hospital5} alt="Hospital 5" />
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <h2>Why Choose MedEase?</h2>
        <p>
          At MedEase, we blend innovation with empathy. Our experienced doctors,
          advanced technology, and global standards ensure every patient
          receives personalized and effective care.
        </p>
        <Link to="/contact" className="btn-primary">
          Contact Us
        </Link>
      </section>
    </div>
  );
}
