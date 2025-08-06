import React from "react";
import "./styles.css";
import Footer from "./Footer";

//Course images
import Cprogramming from "./Images/c-programming.avif";
import Java from "./Images/Java.avif";
import Javascript from "./Images/javascript.avif";
import Python from "./Images/python.avif";

//Language images
import Tamil from "./Images/Tamil.webp";
import English from "./Images/English.webp";
import Malayalam from "./Images/Malayalam.webp";
import Telugu from "./Images/Telugu.webp";
import Kannada from "./Images/Kannada.webp";
import Hindi from "./Images/Hindi.webp";

//Essential images
import Chatgpt from"./Images/Chatgpt.png";
import Chatgpt1 from "./Images/Chatgpt2.png"
import DataEnginner from "./Images/DataEngineer.png"

//Premium

import Days from "./Images/Days.png";
import Development from "./Images/Development.png";
import Python2 from "./Images/Python.png";
import Node from "./Images/Node.png";
import Arti from "./Images/Artificial Intelligence Bundle.png";
import max from "./Images/Maxi.png";
import aws from "./Images/AWS Infrastructure.png";
import Ai from "./Images/AI Tools Unlocked.png";

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "C Programming",
      duration: "4 Hrs",
      language: "English",
      enrolled: "23,415 Enrolled",
      badge: "Atomic",
      imgSrc: Cprogramming,
    },
    {
      id: 2,
      title: "Java",
      duration: "4 Hrs",
      language: "English",
      enrolled: "19,724 Enrolled",
      badge: "Atomic",
      imgSrc: Java,
    },
    {
      id: 3,
      title: "Javascript Zero to Hero",
      duration: "17 Hrs",
      language: "English",
      enrolled: "42,695 Enrolled",
      badge: "Atomic",
      imgSrc: Javascript,
    },
    {
      id: 4,
      title: "Python - IITM Pravartak",
      duration: "6 Hrs",
      language: "Marathi",
      enrolled: "10,545 Enrolled",
      badge: "Atomic",
      imgSrc: Python,
    },
    {
      id: 5,
      title: "Python - IITM Pravartak Certified",
      duration: "6 Hrs",
      language: "Arabic",
      enrolled: "10,545 Enrolled",
      badge: "Atomic",
      imgSrc: Python,
    },
    {
      id: 6,
      title: "Python - IITM Pravartak Certified",
      duration: "6 Hrs",
      language: "Odiya",
      enrolled: "10,545 Enrolled",
      badge: "Atomic",
      imgSrc: Python,
    },
    {
      id: 7,
      title: "Python - IITM Pravartak Certified",
      duration: "6 Hrs",
      language: "Gujarati",
      enrolled: "10,545 Enrolled",
      badge: "Atomic",
      imgSrc: Python,
    },
    {
      id: 8,
      title: "Python - IITM Pravartak Certified",
      duration: "6 Hrs",
      language: "Malayalam",
      enrolled: "10,545 Enrolled",
      badge: "Atomic",
      imgSrc: Python,
    },
  ];

  return (
    <div>  
      <div className="Header">
        <h4 className="Atomic">Atomic Library </h4>
        <p><span className="smallline"></span></p><p>
        Courses are available for Free learning but Certification comes at a nominal fee.
        </p>
      </div>
      <hr/>  
      <div className="courses-container">
      {courses.map((course) => (
        <div className="cards" key={course.id}>
          <img src={course.imgSrc} alt={course.title} className="card-img-top" />
          <div className="card-body">
            <span className="badge">{course.badge}</span>
            <h5 className="cards-title">{course.title}</h5>
            <div className="card-details">
              <p>
                <i className="fas fa-clock"></i> {course.duration}
                <i className="fas fa-globe"></i> {course.language}
              </p>
              <p>
                <i className="fas fa-users"></i> {course.enrolled}
              </p>
            </div>
            <p className="Learn">Learn for FREE</p>
          </div>
        </div>
      ))}
        <div className="view">
        <button className="ViewMore">View More</button>
        </div>
    </div>
    <div className="container text-center mt-4">
        <div className="row">
          <h4 className="Language">Search Courses by Languages</h4>
          <div className="col">
          <img
              src={English}
              alt="Placeholder 1"
              className="img-fluid"
          />
          </div>
          <div className="col">
          <img
              src={Tamil}
              alt="Placeholder 1"
              className="img-fluid"
          />
          </div>
          <div className="col">
          <img
              src={Telugu}
              alt="Placeholder 1"
              className="img-fluid"
          />
          </div>
          <div className="col">
          <img
              src={Malayalam}
              alt="Placeholder 1"
              className="img-fluid"
          />
          </div>
          <div className="col">
          <img
              src={Kannada}
              alt="Placeholder 1"
              className="img-fluid"
          />
          </div>
          <div className="col">
          <img
              src={Hindi}
              alt="Placeholder 1"
              className="img-fluid"
          />
          </div>
        </div>
      </div>
      <div className="Premi">
        <h4 className="Atomic">Essential Library</h4>
        <p><span className="smallline"></span></p><p>
        Courses are available for Free learning but Certification comes at a nominal fee.
        </p>
      </div>
      <hr/> 
      <div className="Essen">
          <div className="Ess1">
          <img
              src={Chatgpt}
              alt="Placeholder 1"
              className="img-fluids"
          />
          </div>
          <div className="Ess1">
          <img
              src={Chatgpt1}
              alt="Placeholder 1"
              className="img-fluids"
          />
          </div>
          <div className="Ess1">
          <img
              src={DataEnginner}
              alt="Placeholder 1"
              className="img-fluids"
          />
          </div>
      </div>
      <div className="Search">
        <h4>Search courses by Categories</h4>
      </div>
    <div className="Premi">
        <h4 className="Atomic">Premium Library</h4>
        <p><span className="smallline"></span></p><p>
Courses are available at an affordable price & valuable certifications are included.
        </p>
      </div>
      <hr/>
      <div className="Pre">
          <div className="pre1">
          <img
              src={Node}
              alt="Placeholder 1"
              className="img-fluids"
          />
          </div>
          <div className="pre1">
          <img
              src={Python2}
              alt="Placeholder 1"
              className="img-fluids"
          />
          </div>
          <div className="pre1">
          <img
              src={Development}
              alt="Placeholder 1"
              className="img-fluids"
          />
          </div>
          <div className="pre1">
          <img
              src={Days}
              alt="Placeholder 1"
              className="img-fluids"
          />
          </div>
      </div>
      <Footer />
    </div>
  );
};
export default Courses; 