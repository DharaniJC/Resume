import React from "react";
import "./App.css";
import profilePic from "./profile.jpg"; // add a sample photo inside src folder

export default function App() {
  return (
    <div className="resume-container">
      <div className="resume-card">
        {/* Header */}
        <div className="resume-header">
          <div className="header-left">
            <img src={profilePic} alt="Profile" className="profile-pic" />
          </div>
          <div className="header-right">
            <h1>Dharani J.C</h1>
            <p className="role">Full Stack Developer</p>
            <div className="contact">
              <p>Email: dharanimouli53460@gmail.com | Phone: +91 9585845324</p>
              <p>LinkedIn: linkedin.com/in/dharanijc | GitHub: github.com/dharanijc</p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="resume-body">
          {/* Left Sidebar */}
          <div className="left-column">
            <section>
              <h2>Profile</h2>
              <p>
                Passionate Full Stack Developer in designing 
                and building scalable web applications 
                using modern
                technologies. Strong problem-solving skills and a knack for
                writing clean, efficient code.
              </p>
            </section>

            <section>
              <h2>Skills</h2>
              <ul>
                <li>JavaScript, </li>
                <li>React,</li>
                <li>Node.js,</li>
                <li>MongoDB, MySQL</li>
                <li>HTML, CSS</li>
                <li>REST APIs, GraphQL</li>
                <li>Git, Docker, AWS</li>
              </ul>
            </section>

            <section>
              <h2>Education</h2>
              <p>
                B.Sc Computer Science <br />
                Sourashtra College, 2023
              </p>
            </section>
          </div>

          {/* Right Content */}
          <div className="right-column">
            <section>
              <h2>Experience</h2>
              <div className="job">
                <h3></h3>
                <p className="company">--NIL--</p>
                <ul>
                  <li> Fresher trying for a job of Full-Stack Developer </li>
                </ul>
              </div>

            </section>

            <section>
              <h2>Projects</h2>
              <ul>
                <li>
                  <strong>Portfolio Website:</strong> Personal website with
                  modern UI, responsive design, and contact form.
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
