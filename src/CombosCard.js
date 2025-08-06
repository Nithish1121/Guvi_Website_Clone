import React from "react";
import "./styles.css";

// Import images
import Combo1 from "./Images/Combo1.avif";
import Combo2 from "./Images/Combo2.avif";
import Combo3 from "./Images/Combo3.avif";
import Combo4 from "./Images/Combo4.avif";
import Combo5 from "./Images/Combo5.avif";
import Combo6 from "./Images/Combo6.avif";
import Combo7 from "./Images/Combo7.avif";
import Combo8 from "./Images/Combo8.avif";

// Import Footer component
import Footers from "./Footers";

const CoursesCards = () => {
  const cardcourses = [
    {
      id: 1,
      title: "3ds Max and V-Ray Bundle",
      language: "English",
      enrolled: "2019 Enrolled",
      currentPrice: "₹2499/-",
      originalPrice: "₹3000/-",
      discount: "You save ₹501 (16.7% Off)",
      badge: "Premium",
      imageSrc: Combo1,
    },
    {
      id: 2,
      title: "AI Tools Unlocked",
      language: "English",
      enrolled: "2015 Enrolled",
      currentPrice: "₹2499/-",
      originalPrice: "₹3000/-",
      discount: "You save ₹501 (16.7% Off)",
      badge: "Premium",
      imageSrc: Combo2,
    },
    {
      id: 3,
      title: "AWS Infrastructure",
      language: "English",
      enrolled: "2017 Enrolled",
      currentPrice: "₹2499/-",
      originalPrice: "₹3000/-",
      discount: "You save ₹501 (16.7% Off)",
      badge: "Premium",
      imageSrc: Combo3,
    },
    {
      id: 4,
      title: "Artificial Intelligence Bundle",
      language: "English",
      enrolled: "2019 Enrolled",
      currentPrice: "₹2500/-",
      originalPrice: "₹9000/-",
      discount: "You save ₹6501 (72.23% Off)",
      badge: "Premium",
      imageSrc: Combo4,
    },
    {
      id: 5,
      title: "Data Science Combo",
      language: "English",
      enrolled: "1500 Enrolled",
      currentPrice: "₹3000/-",
      originalPrice: "₹4500/-",
      discount: "You save ₹1500 (33% Off)",
      badge: "Premium",
      imageSrc: Combo5,
    },
    {
      id: 6,
      title: "Full Stack Developer Combo",
      language: "English",
      enrolled: "2500 Enrolled",
      currentPrice: "₹5000/-",
      originalPrice: "₹8000/-",
      discount: "You save ₹3000 (37.5% Off)",
      badge: "Premium",
      imageSrc: Combo6,
    },
    {
      id: 7,
      title: "Machine Learning Combo",
      language: "English",
      enrolled: "3000 Enrolled",
      currentPrice: "₹4500/-",
      originalPrice: "₹6000/-",
      discount: "You save ₹1500 (25% Off)",
      badge: "Premium",
      imageSrc: Combo7,
    },
    {
      id: 8,
      title: "Cybersecurity Combo",
      language: "English",
      enrolled: "2200 Enrolled",
      currentPrice: "₹3500/-",
      originalPrice: "₹5000/-",
      discount: "You save ₹1500 (30% Off)",
      badge: "Premium",
      imageSrc: Combo8,
    },
  ];

  return (
    <div>
      <div className="courses-containers">
        {cardcourses.map((course) => (
          <div className="cards" key={course.id}>
            <img src={course.imageSrc} alt={course.title} className="card-img-tops" />
            <div className="card-body">
              <span className="badgess">{course.badge}</span>
              <h5 className="card-titles">{course.title}</h5>
              <div className="card-details">
                <p>
                  <i className="fas fa-globe"></i> {course.language}
                  <i className="fas fa-users"></i> {course.enrolled}
                </p>
              </div>
              <div className="card-pricing">
                <p className="current-price">
                  {course.currentPrice}
                  <span className="original-price">{course.originalPrice}</span>
                </p>
              </div>
              <p className="discount">{course.discount}</p>
            </div>
          </div>
        ))}
        <div className="view">
          <button className="ViewMore">View More</button>
        </div>
      </div>
      {/* Add Footer Component */}
      <Footers/>
    </div>
  );
};

export default CoursesCards;
