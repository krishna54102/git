import React from 'react';
import './Navbar.css';
import logo from '../assets/rollup-logo.svg'; 

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left - Logo */}
      <div className="navbar-left">
        <img src={logo} alt="Rollup Logo" className="navbar-logo" />
        <span className="navbar-title">Rollup</span>
      </div>

      {/* Center - Search */}
      <div className="navbar-center">
        <span role="img" aria-label="search">🔍</span>
        <input type="text" placeholder="Search" />
        <kbd>Ctrl K</kbd>
      </div>

      {/* Right - Links */}
      <div className="navbar-right">
        <a href="#">guide</a>
        <a href="#">repl</a>
        <a href="#">chat ↗</a>
        <a href="#">opencollective ↗</a>
        <button>🌐</button>
        <button>🌓</button>
        <a href="#"><img src="https://github.com/favicon.ico" alt="GitHub" /></a>
        <a href="#"><img src="https://joinmastodon.org/favicon.png" alt="Mastodon" /></a>
      </div>
    </nav>
  );
};

export default Navbar;
