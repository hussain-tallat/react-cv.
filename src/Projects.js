
import React from 'react';

function Projects() {
  return (
    <section id="projects" className="cv-section">
      <h2>Highlighted Projects</h2>
      
      <div className="project-item">
        <h3>AI-Based Smart Wardrobe (VR/AR)</h3>
        <p className="tools">Tools: Unity 3D, ARKit/ARCore, Python, OpenCV</p>
        <p>
          Developed an intelligent virtual wardrobe system for AR visualization
          and AI-based outfit recommendations using body detection.
        </p>
      </div>

      <div className="project-item">
        <h3>MiniLang++ Compiler</h3>
        <p className="tools">Tools: Python, Lex/Yacc Concepts</p>
        <p>
          Designed a front-end compiler for a simplified language, supporting
          lexical, syntax, and semantic analysis.
        </p>
      </div>

      <div className="project-item">
        <h3>Smart University Management System</h3>
        <p className="tools">Tools: MySQL, C++, HTML, CSS, PHP</p>
        <p>
          Built a comprehensive platform managing student, teacher, library,
          and fee modules with an admin dashboard.
        </p>
      </div>

      <div className="project-item">
        <h3>Intelligent Banking System</h3>
        <p className="tools">Tools: C++, Object-Oriented Programming</p>
        <p>
          Created a secure banking system supporting transactions, account
          management, and data encryption.
        </p>
      </div>

      <div className="project-item">
        <h3>Cloud-Based Hotel Booking Platform</h3>
        <p className="tools">Tools: JavaScript, Node.js, MySQL, HTML/CSS</p>
        <p>
          Designed an online hotel booking web app with real-time availability
          and secure payment management.
        </p>
      </div>
    </section>
  );
}

export default Projects;