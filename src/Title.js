import React from 'react';
import logo from '../src/Images/guvilogo-hcl.webp';
import './styles.css';

const TitleNav = () => {
  return (
    <div className="FirstNav">
      <ul className="nav d-flex justify-content-between w-100">
        <li className="nav-item">
          <img 
            src={logo} 
            alt="Logo" 
            className="navbar-logo" 
          />
        </li>
        <div className="d-flex">
          {/* Links for navigation */}
          <li className="nav-item">
            <a className="nav-link login-box" href="/login">
              Login
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link signup-box" href="/signup">
              Sign Up
            </a>
          </li>
        </div>
      </ul>
    </div>
  );
};

export default TitleNav;
