import React, { useState } from "react";
import "./BookAppointment.css";

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.date ||
      !formData.doctor
    ) {
      setError("⚠️ Please fill in all required fields!");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/api/appointments/book/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          doctor: "",
          date: "",
          message: "",
        });
        setTimeout(() => setSubmitted(false), 3000);
      } else {
        setError("❌ Failed to book appointment. Try again.");
      }
    } catch (err) {
      setError("❌ Server not reachable.");
    }
  };

  return (
    <div className="book-page">
      <div className="book-container">
        <h2 className="book-title">Book an Appointment</h2>
        <p className="book-subtitle">
          Fill out the form below and we’ll confirm your booking shortly.
        </p>

        <form onSubmit={handleSubmit} className="book-form">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <select
            name="doctor"
            value={formData.doctor}
            onChange={handleChange}
            className="doctor-select"
            required
          >
            <option value="">Select Doctor</option>
            <option>Dr. Hari — Cardiologist</option>
            <option>Dr. Pavitra — Neurologist</option>
            <option>Dr. Surya — Orthopedic Surgeon</option>
            <option>Dr. Meena — Pediatrician</option>
            <option>Dr. Revathi — General Physician</option>
            <option>Dr. Kavya — Dermatologist</option>
            <option>Dr. Manoj — ENT Specialist</option>
            <option>Dr. Priya — Gynecologist</option>
            <option>Dr. Danush — Ophthalmologist</option>
            <option>Dr. Elakkiya — Psychiatrist</option>
          </select>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Describe your concern (optional)"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="book-btn">
            Submit Appointment
          </button>

          {submitted && (
            <div className="success-popup">
              ✅ Appointment booked successfully!
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
