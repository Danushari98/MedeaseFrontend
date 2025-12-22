import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://127.0.0.1:8000/api/contact/submit/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      alert(data.message || "Message sent!");
      setFormData({ full_name: "", email: "", phone: "", message: "" });
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to send message.");
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <h2 className="contact-title">Get in Touch</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="full_name" type="text" placeholder="Full Name" className="contact-input" value={formData.full_name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email Address" className="contact-input" value={formData.email} onChange={handleChange} required />
          <input name="phone" type="tel" placeholder="Phone Number" className="contact-input" value={formData.phone} onChange={handleChange} required />
          <textarea name="message" placeholder="Your Message" className="contact-textarea" value={formData.message} onChange={handleChange} required />
          <button type="submit" className="contact-btn">Send Message</button>
        </form>
      </div>
    </div>
  );
}
