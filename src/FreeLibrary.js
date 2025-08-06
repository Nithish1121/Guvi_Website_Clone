import React from "react";
import "./FreeLibrary.css";
import Footer from "./Footer";

// Import images
import Free1 from "./Images/free1.avif";
import Free2 from "./Images/free2.avif";
import Free3 from "./Images/free3.avif";
import Free4 from "./Images/free4.avif";
import Free5 from "./Images/free5.avif";
import Free6 from "./Images/free6.avif";
import Free7 from "./Images/free7.avif";
import Free8 from "./Images/free8.avif";

const FreeLibrary = () => {
  const freelibrary = [
    {
      id: 1,
      title: "Advanced Java ",
      duration: "3 Hrs",
      language: "Tamil",
      enrolled: "2001 Enrolled",
      badge: "Free",
      imgSrc: Free1,
    },
    {
      id: 2,
      title: "Algebra",
      duration: "17 Hrs",
      language: "English",
      enrolled: "2000 Enrolled",
      badge: "Free",
      imgSrc: Free2,
    },
    {
      id: 3,
      title: "Angular JS",
      duration: "1 Hrs",
      language: "Tamil",
      enrolled: "2000 Enrolled",
      badge: "Free",
      imgSrc: Free3,
    },
    {
      id: 4,
      title: "Binary Tree Traversal",
      duration: "6 Hrs",
      language: "English",
      enrolled: "2000 Enrolled",
      badge: "Free",
      imgSrc: Free4,
    },
    {
      id: 5,
      title: "Binary Tree Traversal For Beginners",
      duration: "3 Hrs",
      language: "English",
      enrolled: "2000 Enrolled",
      badge: "Free",
      imgSrc: Free5,
    },
    {
      id: 6,
      title: "Bootstrap",
      duration: "6 Hrs",
      language: "Tamil",
      enrolled: "2000 Enrolled",
      badge: "Free",
      imgSrc: Free6,
    },
    {
      id: 7,
      title: "C",
      duration: "5 Hrs",
      language: "English",
      enrolled: "2015 Enrolled",
      badge: "Free",
      imgSrc: Free7,
    },
    {
      id: 8,
      title: "C",
      duration: "6 Hrs",
      language: "Bengali",
      enrolled: "2000 Enrolled",
      badge: "Free",
      imgSrc: Free8,
    },
  ];

  return (
    <div>
      <div className="course-container">
        {freelibrary.map((course) => (
          <div className="card" key={course.id}>
            <img src={course.imgSrc} alt={course.title} className="card-img-top" />
            <div className="card-body">
              <span className="badges">{course.badge}</span>
              <h5 className="cards-title">{course.title}</h5>
              <div className="card-detail">
                <p>
                  <i className="fas fa-clock"></i> {course.duration} &nbsp;
                  <i className="fas fa-globe"></i> {course.language}
                  <i className="fas fa-users"></i> {course.enrolled}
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

export default FreeLibrary;
