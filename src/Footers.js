import React from "react";
import "./styles.css";
const Footers = () => {
  return (
    <footer className="footers bg-dark text-white py-6">
      <div className="containers mx-auto grid grid-cols-5 gap-6">
        {/* Zen Class */}
        <div>
          <h5 className="font-bold mb-4">Zen Class<div className="live"><span className="live-indicator lve"></span><span className="Live">LIVE CLASS</span></div></h5>
          <ul className="space-y-2">
            <li>Full Stack Development</li>
            <li>Automation & Testing</li>
            <li>Data Science</li>
            <li>UI/UX</li>
            <li>DevOps</li>
            <li>Data Engineering</li>
            <li>Business Analytics with Digital Marketing</li>
            <li>All Programs</li>
          </ul>
        </div>

        {/* Popular Courses */}
        <div>
          <h3 className="font-bold mb-4">Popular Courses</h3>
          <ul className="space-y-2">
            <li>Python – IIT-M Pravartak Certified</li>
            <li>Java</li>
            <li>Mobile Hacking</li>
            <li>C Programming</li>
            <li>AWS</li>
            <li>Angular</li>
            <li>Dark Web</li>
            <li>All Courses</li>
          </ul>
        </div>

        {/* Self-Paced Courses */}
        <div>
          <h3 className="font-bold mb-4">Self-Paced Courses</h3>
          <ul className="space-y-2">
            <li>Premium Pass</li>
            <li>Courses Library</li>
            <li>Free Library</li>
            <li>Combos</li>
          </ul>
          <h3 className="font-bold mt-6 mb-4">Practice Platforms</h3>
          <ul className="space-y-2">
            <li>CodeKata</li>
            <li>WebKata</li>
            <li>Debugging</li>
            <li>IDE</li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h3 className="font-bold mb-4">Products</h3>
          <ul className="space-y-2">
            <li>HackerKID</li>
            <li>Placement Preparation</li>
            <li>GUVI for Corporates</li>
          </ul>
          <h3 className="font-bold mt-6 mb-4">Resources</h3>
          <ul className="space-y-2">
            <li>
              Success Stories <span className="bad"> New</span>
            </li>
            <li>Learn Hub</li>
            <li>Blog</li>
            <li>Web Stories</li>
            <li>Forum</li>
            <li>Rewards</li>
            <li>Refer a friend</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-bold mb-4">Company</h3>
          <ul className="space-y-2">
            <li>Refund Policy</li>
            <li>FAQs</li>
            <li>Contact Us</li>
            <li>About Us</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footers;
