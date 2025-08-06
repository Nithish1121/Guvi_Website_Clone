import React from "react";
import "./Webinar.css";
import Footer from "./Footer"; // Import the Footer component

// Import images
import Web1 from "./Images/Web1.avif";
import Web2 from "./Images/Web2.avif";
import Web3 from "./Images/Web3.avif";
import Web4 from "./Images/Web4.avif";
import Web5 from "./Images/Web5.avif";
import Web6 from "./Images/Web6.avif";
import Web7 from "./Images/Web7.avif";
import Web8 from "./Images/Web8.avif";

const Webinar = () => {
  const webinar = [
    {
      id: 1,
      title: "Application of Data Engineering in Machine Learnin...",
      duration: "3 Hr 24 Mins",
      imgSrc: Web1,
    },
    {
      id: 2,
      title: "Basics of Web Analytics using Python",
      duration: "55 Mins",
      imgSrc: Web2,
    },
    {
      id: 3,
      title: "Become a Full Stack Developer in 90 Days",
      duration: "2 Hrs 30 Mins",
      imgSrc: Web3,
    },
    {
      id: 4,
      title: "Become a soldier through CyberSecurity",
      duration: "1 Hr 34 Mins",
      imgSrc: Web4,
    },
    {
      id: 5,
      title: "Build a Real-time ML application in Sales Predicti...",
      duration: "2 Hrs 22 Mins",
      imgSrc: Web5,
    },
    {
      id: 6,
      title: "Build your First Machine Learning Model",
      duration: "6 Hr 17 Mins",
      imgSrc: Web6,
    },
    {
      id: 7,
      title: "Can non-techies become Data Scientists! Ashwin say...",
      duration: "1 Hr 29 Mins",
      imgSrc: Web7,
    },
    {
      id: 8,
      title: "Data Science vs Full Stack Developer",
      duration: "1 Hr 1 Min",
      imgSrc: Web8,
    },
  ];

  return (
    <div>
      <div className="courses-container">
        {webinar.map((course) => (
          <div className="card" key={course.id}>
            <img src={course.imgSrc} alt={course.title} className="card-img-top" />
            <div className="card-body">
              <h5 className="card-title">{course.title}</h5>
              <div className="card-details">
                <p>
                  <i className="fas fa-clock"></i> {course.duration} &nbsp;
                </p>
              </div>
            </div>
          </div>
        ))}
        <div className="view">
          <button className="ViewMore">View More</button>
        </div>
      </div>
      {/* Add Footer Component */}
      <Footer />
    </div>
  );
};

export default Webinar;
