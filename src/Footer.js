
import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {currentYear} Hussain Tallat
      </p>
      <p>
        <a href="https://github.com/hussain-tallat" target="_blank" rel="noopener noreferrer">
          View my GitHub
        </a>
      </p>
    </footer>
  );
}

export default Footer;