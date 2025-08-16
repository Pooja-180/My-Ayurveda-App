import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/signup');
  };

  return (
    <div className="homepage full-size">
      <header className="homepage-header">
        <div className="logo-container">
          <img src="/logo.png" alt="Ayurveda Logo" className="logo-image" />
          <span className="logo-text">Ayurveda</span>
        </div>
        <nav className="navbar">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>
      <main className="homepage-main">
        <h1 className="main-heading">Discover the Power of <span className="highlight">Ayurvedic</span> Healing</h1>
        <p>Explore ancient wisdom with modern understanding. Your journey to holistic wellbeing starts here.</p>
        <button className="get-started-btn" onClick={handleGetStarted}>Get Started</button>

        {/* Adding images to the homepage */}
        
      </main>
      <section className="features">
        <div className="feature">
          <img src="/natural-medicine.png" alt="Natural Remedies" />
          <h3>Natural Remedies</h3>
          <p>Discover traditional Ayurvedic herbs and their healing properties</p>
        </div>
        <div className="feature">
          <img src="/holistic.png" alt="Holistic Wellness" />
          <h3>Holistic Wellness</h3>
          <p>Learn about balanced living through Ayurvedic principles</p>
        </div>
        <div className="feature">
          <img src="/expert.png" alt="Expert Guidance" />
          <h3>Expert Guidance</h3>
          <p>Access verified Ayurvedic practitioners and authentic knowledge</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
