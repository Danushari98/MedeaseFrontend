import React, { useState } from "react";
import "./HealthLibrary.css";

export default function HealthLibrary() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const articles = [
    {
      title: "Heart Health Tips",
      description: "Learn how to maintain a healthy heart with proper diet, exercise, and lifestyle changes.",
      fullText: "Maintain your heart health by incorporating more fruits, vegetables, and whole grains into your diet. Exercise for at least 30 minutes a day and avoid smoking and high stress levels.",
    },
    {
      title: "Understanding Diabetes",
      description: "A complete guide to managing blood sugar and preventing complications through daily habits.",
      fullText: "Diabetes management involves maintaining healthy blood sugar levels through diet, regular exercise, medication, and consistent health checkups.",
    },
    {
      title: "Mental Wellness",
      description: "Explore mindfulness, stress management, and ways to protect your emotional well-being.",
      fullText: "Mental wellness includes managing stress, practicing gratitude, and connecting with others. Regular meditation and proper sleep are key to emotional balance.",
    },
    {
      title: "Nutrition and Diet",
      description: "Know the power of balanced meals, hydration, and the role of vitamins and minerals.",
      fullText: "Balanced nutrition ensures your body functions optimally. Include proteins, carbohydrates, fats, vitamins, and minerals in every meal for complete health.",
    },
    {
      title: "Preventive Health Checkups",
      description: "Discover the importance of regular screenings for early disease detection and care.",
      fullText: "Preventive checkups help detect conditions early, enabling better treatment outcomes. Schedule annual screenings based on your age and family history.",
    },
    {
      title: "Child Health Essentials",
      description: "A guide for parents on vaccines, healthy growth, and common childhood illnesses.",
      fullText: "Ensure your child’s good health with timely vaccinations, balanced meals, and plenty of outdoor play for physical and mental development.",
    },
  ];

  const toggleReadMore = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="health-library">
      <header className="health-header">
        <h1>Health Library</h1>
        <p>
          Stay informed and take charge of your health. Explore expert articles,
          wellness tips, and medical insights curated by MedEase specialists.
        </p>
      </header>

      <div className="articles-grid">
        {articles.map((item, index) => (
          <div
            key={index}
            className={`article-card ${expandedIndex === index ? "expanded" : ""}`}
          >
            <h3>{item.title}</h3>
            <p>
              {expandedIndex === index ? item.fullText : item.description}
            </p>
            <a
              href="#"
              className="read-more"
              onClick={(e) => {
                e.preventDefault();
                toggleReadMore(index);
              }}
            >
              {expandedIndex === index ? "Read Less ←" : "Read More →"}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
