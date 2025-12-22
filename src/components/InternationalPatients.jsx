import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import navigation hook
import "./InternationalPatients.css";

export default function InternationalPatients() {
  const navigate = useNavigate(); // ✅ Initialize navigation

  const supportServices = [
    {
      title: "Visa & Travel Assistance",
      desc: "Our team helps you with medical visa documentation, airport pickup, and travel coordination.",
      icon: "✈️",
    },
    {
      title: "Accommodation Support",
      desc: "Comfortable and hygienic stay arrangements near the hospital for patients and families.",
      icon: "🏨",
    },
    {
      title: "Language Assistance",
      desc: "Multilingual interpreters ensure clear communication between doctors and international patients.",
      icon: "🗣️",
    },
    {
      title: "World-Class Medical Care",
      desc: "Access to advanced healthcare, specialized doctors, and globally recognized treatment protocols.",
      icon: "🏥",
    },
    {
      title: "Personalized Patient Care",
      desc: "Dedicated coordinators guide you through every step of your medical journey with compassion.",
      icon: "🤝",
    },
    {
      title: "Post-Treatment Follow-up",
      desc: "We ensure your recovery continues smoothly with online consultations after you return home.",
      icon: "💻",
    },
  ];

  // ✅ Function to navigate to the Contact page
  const goToContact = () => {
    navigate("/contact");
  };

  return (
    <div className="international-container">
      <div className="header-section">
        <h1>International Patients</h1>
        <p>
          At <span className="highlight">MedEase</span>, we provide seamless, end-to-end care for patients across the globe — 
          ensuring comfort, clarity, and confidence throughout their medical journey.
        </p>
      </div>

      <div className="services-grid">
        {supportServices.map((item, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="contact-section">
        <h2>Need Help Planning Your Visit?</h2>
        <p>
          Reach out to our International Patient Support Team — we’ll guide you every step of the way.
        </p>
        <button className="contact-btn" onClick={goToContact}>
          Contact Support
        </button>
      </div>
    </div>
  );
}
