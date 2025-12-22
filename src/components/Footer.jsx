import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo + About */}
        <div className="footer-section">
          <h2 className="footer-logo">MedEase<span>+</span></h2>
          <p className="footer-about">
            Your trusted healthcare companion. Book appointments, consult doctors, and manage your health — all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/speciality">Speciality</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/book">Book Appointment</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p><FaMapMarkerAlt /> 45 MedEase Road, Coimbatore</p>
          <p><FaPhone /> +91 98765 43210</p>
          <p><FaEnvelope /> support@medease.in</p>
        </div>

        {/* Social Links */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} MedEase Healthcare. All rights reserved.
      </div>
    </footer>
  );
}
