import React from 'react';

const Hero = () => {
  return (
    <section id="accueil" className="hero-section">
      <div className="container">
        <h1 className="display-4 fw-bold mb-4">Bienvenue chez FreshMood</h1>
        <p className="lead mb-4">Une expérience culinaire unique dans une ambiance chaleureuse et moderne</p>
        <a href="#reservation" className="btn btn-primary btn-lg">Réserver une table</a>
      </div>
    </section>
  );
};

export default Hero;