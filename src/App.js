
import React from 'react';
import './App.css'; 

import Intro from './Intro';
import About from './About';
import Education from './Education';
import Skills from './Skills';
import Projects from './Projects';
import Footer from './Footer'; 

function App() {
  return (
    <div className="App">
      {}
      <Intro />

      {}
      <div className="main-content-wrapper">
        <div className="left-column">
          <About />
          <Projects />
        </div>
        
        <div className="right-column">
          <Skills />
          <Education />
        </div>
      </div>

      {}
      <Footer />
    </div>
  );
}

export default App;