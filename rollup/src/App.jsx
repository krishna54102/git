import { useState } from 'react';
import { features } from './component/Roll';
import FeatureCard from './component/FeatureCard';
import Navbar from './component/Navbar';
import './component/Navbar.css'
import logo from './assets/rollup-logo.svg';



function App() {
  return (
    <>
    <Navbar/>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1><span className="highlight">rollup.js</span><br />The JavaScript<br />module bundler</h1>
          <p>Compile small pieces of code into something larger<br />and more complex</p>
          <div className="hero-buttons">
            <button className="btn primary">Get Started</button>
            <button className="btn secondary">View on GitHub</button>
          </div>
        </div>
        <div className="hero-logo">
          <img src={logo} alt="Rollup Logo" />
        </div>
      </section>

      {/* Features Section */}
      <div className="features-grid">
        {features.map(({ icon, title, description, linkText, linkUrl }) => (
          <FeatureCard
            key={title}
            icon={icon}
            title={title}
            description={description}
            linkText={linkText}
            linkUrl={linkUrl}
          />
        ))}
      </div>
    </>
  );
}

export default App;
