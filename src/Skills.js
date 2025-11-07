
import React from 'react';

function Skills() {
  return (
    <section id="skills" className="cv-section">
      <h2>Professional Skills</h2>
      
      <div className="skill-category">
        <h4>Programming Languages</h4>
        <div className="skills-list">
          <span className="skill-tag">JavaScript</span>
          <span className="skill-tag">C++</span>
          <span className="skill-tag">Python</span>
        </div>
      </div>

      <div className="skill-category">
        <h4>Core Concepts</h4>
        <div className="skills-list">
          <span className="skill-tag">OOP</span>
          <span className="skill-tag">DSA</span>
          <span className="skill-tag">Database Management</span>
          <span className="skill-tag">Compiler Construction</span>
        </div>
      </div>

      <div className="skill-category">
        <h4>Tools & Technologies</h4>
        <div className="skills-list">
          <span className="skill-tag">MySQL</span>
          <span className="skill-tag">Visual Studio</span>
          <span className="skill-tag">Ubuntu/Linux</span>
          <span className="skill-tag">Cisco Packet Tracer</span>
          <span className="skill-tag">EMU8086</span>
          <span className="skill-tag">Microsoft Office</span>
        </div>
      </div>
    </section>
  );
}

export default Skills;