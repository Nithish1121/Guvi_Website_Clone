import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./styles.css";
import Courses from "./CoursesCard";
import CoursesCards from "./CombosCard";
import FreeLibrary from "./FreeLibrary";
import Webinar from "./Webinar";
import Banner from "./Images/Banner.avif";


const CoursesNav = () => {
  const [active, setActive] = useState("");

  const handleActive = (course) => {
    setActive(course);
  };

  return (
    <Router>
      <div className="image-container">
        <img src={Banner} alt="Header" className="header-image" />
      </div>

      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Left: Navigation Links */}
          <div className="CoursesNav">
            <ul className="nav nav-underline">
              {[
                { name: "Course Library", path: "/course-library" },
                { name: "Combo", path: "/combo" },
                { name: "Free Library", path: "/free-library" },
                { name: "Webinars", path: "/webinars" },
              ].map((course) => (
                <li className="nav-item" key={course.name}>
                  <Link
                    to={course.path}
                    className={`nav-link Courses ${active === course.name ? "active" : ""}`}
                    onClick={() => handleActive(course.name)}
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Search Bar and Dropdowns */}
          <div className="dropdown">
            <button
              className="btn btn-secondary dropdown-toggle"
              type="button"
              id="searchDropdown1"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Sort By
            </button>
            <ul className="dropdown-menu" aria-labelledby="searchDropdown1">
              <li>
                <Link className="dropdown-item" to="#">
                  Category 1
                </Link>
              </li>
              <li>
                <Link className="dropdown-item" to="#">
                  Category 2
                </Link>
              </li>
              <li>
                <Link className="dropdown-item" to="#">
                  Category 3
                </Link>
              </li>
            </ul>
          </div>
          <div className="exploredropdown">
            <button
              className="btn btn-secondary dropdown-toggle"
              type="button"
              id="searchDropdown2"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Explore
            </button>
            <ul className="dropdown-menu" aria-labelledby="searchDropdown2">
              <li>
                <Link className="dropdown-item" to="#">
                  Category 1
                </Link>
              </li>
              <li>
                <Link className="dropdown-item" to="#">
                  Category 2
                </Link>
              </li>
              <li>
                <Link className="dropdown-item" to="#">
                  Category 3
                </Link>
              </li>
            </ul>
          </div>
          <form className="d-flex align-items-center" role="search">
            <div className="search-container me-3">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search for anything"
                aria-label="Search"
              />
              <i className="fas fa-search search-icon"></i>
            </div>
          </form>
        </div>
      </nav>

      {/* Define Routes */}
      <Routes>
        <Route path="/course-library" element={<Courses />} />
        <Route path="/combo" element={<CoursesCards />} />
        <Route path="/free-library" element={<FreeLibrary />} />
        <Route path="/webinars" element={<Webinar />} />
      </Routes>
    </Router>
  );
};

export default CoursesNav;
