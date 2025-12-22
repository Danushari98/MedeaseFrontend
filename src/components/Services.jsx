import React from "react";
import "./Services.css";

export default function Services() {
  const services = [
    {
      title: "Ambulance",
      desc: "Emergency Medical Services (EMS) systems operate continuously to ensure that help is available immediately upon calling the emergency number (e.g., 911, 112, 999)..",
      icon: "🚑",
    },
    {
      title: "Homecare",
      desc: "Homecare is a broad term for professional support services provided to an individual directly in their private residence. Its primary purpose is to help people maintain their independence and manage health conditions or disabilities without having to move into a nursing home or other facility.",
      icon: "🏡",
    },
    {
      title: "BuyMedicine",
      desc: "Within a Homecare or Clinical Visit Tracking system,or is classified as a Personal/Supportive Care Task. It is a crucial element of the patient's care plan, ensuring they have the necessary pharmaceutical supplies.",
      icon: "💊",
    },
    {
      title: "Telemedicine",
      desc: "Telemedicine is the use of telecommunication and information technologies to provide clinical healthcare from a distance. Essentially, it allows healthcare professionals to evaluate, diagnose, and treat patients without an in-person visit.",
      icon: "🌡",
    },
    {
      title: "Airambulance",
      desc: "An air ambulance is a specially equipped aircraft (usually a helicopter or fixed-wing airplane) used to quickly transport patients who are critically ill or injured, especially over long distances or from difficult-to-access locations. 🚁⚕️.",
      icon: "🚁",
    },
    {
      title: "ElderCare",
      desc: "Gentle and effective care for infants, children, and adolescents with a focus on holistic health.",
      icon: "🤒",
    },
  ];

  return (
    <div className="services-container">
      <h1 className="services-heading">Our Medical Services</h1>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
