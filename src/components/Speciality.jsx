import React from "react";
import "./Speciality.css";

export default function Speciality() {
  const specialties = [
    {
      name: "Cardiology",
      description: "Comprehensive heart care with advanced diagnostic and treatment options.",
      image: "https://img.freepik.com/premium-photo/stethoscope-hd-8k-wall-paper-stock-photographic-image_890746-97743.jpg",
    },
    {
      name: "Neurology",
      description: "Expert care for brain, spine, and nervous system disorders.",
      image: "https://media.istockphoto.com/id/1216658919/photo/neuronal-network-with-electrical-activity-of-neuron-cells-3d-rendering-illustration.jpg?s=612x612&w=0&k=20&c=Ma0mvWER2JNgqKhh7PZSWGooS7wiWaSL1u8_zaa25Mg=",
    },
    {
      name: "Orthopedic Surgery",
      description: "Treatment for bone, joint, and muscle conditions to restore mobility.",
      image: "https://e0.pxfuel.com/wallpapers/943/494/desktop-wallpaper-orthopedic-orthopedic.jpg",
    },
    {
      name: "Pediatrics",
      description: "Comprehensive healthcare services for children from birth to adolescence.",
      image: "https://t4.ftcdn.net/jpg/04/84/86/95/360_F_484869531_B79MGsEMR6KgiO6hSbcpwCNSux12qk13.jpg",
    },
    {
      name: "General Medicine",
      description: "Personalized care for common illnesses, preventive health, and routine checkups.",
      image: "https://img.freepik.com/free-photo/medium-shot-smiley-doctor-with-coat-stethoscope_23-2148827723.jpg",
    },
    {
      name: "Dermatology",
      description: "Advanced skin, hair, and nail care by experienced dermatologists.",
      image: "https://images.unsplash.com/photo-1713085085470-fba013d67e65?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGVybWF0b2xvZ3l8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000",
    },
    {
      name: "ENT (Ear, Nose, Throat)",
      description: "Comprehensive ENT treatments for sinus, throat, and hearing disorders.",
      image: "https://images.pexels.com/photos/5206942/pexels-photo-5206942.jpeg?cs=srgb&dl=pexels-karola-g-5206942.jpg&fm=jpg",
    },
    {
      name: "Gynecology",
      description: "Expert women’s healthcare services from adolescence through menopause.",
      image: "https://plus.unsplash.com/premium_photo-1661606400554-a2055d50ee08?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3luZWNvbG9naXN0fGVufDB8fDB8fHww&fm=jpg&q=60&w=3000",
    },
    {
      name: "Ophthalmology",
      description: "Advanced vision and eye care with modern diagnostic technology.",
      image: "https://www.researchgate.net/publication/327746572/figure/fig2/AS:11431281256545861@1719547578271/8K-UHD-microscopic-camera-for-ophthalmic-surgery-in-the-operating-room-site.jpg",
    },
    {
      name: "Psychiatry",
      description: "Comprehensive mental health care for emotional well-being and stability.",
      image: "https://marymathacollege.edu.in/media/knowledge-spark-flash-hand.jpg",
    },
  ];

  return (
    <div className="speciality-section">
      <h2 className="speciality-title">Our Specialities</h2>
      <p className="speciality-subtitle">
        Explore a wide range of departments offering specialized medical care for every need.
      </p>

      <div className="speciality-grid">
        {specialties.map((speciality, index) => (
          <div className="speciality-card" key={index}>
            <img src={speciality.image} alt={speciality.name} />
            <h3>{speciality.name}</h3>
            <p>{speciality.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
