import React from 'react';

const About = () => {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="section-title">Notre Philosophie</h2>
            <p className="mb-4">Chez FreshMood, nous croyons que la nourriture est bien plus qu'un simple repas. C'est une expérience qui éveille les sens, crée des souvenirs et rassemble les gens.</p>
            <p>Notre chef étoilé, Jean-Luc Martin, sélectionne soigneusement des ingrédients frais et locaux pour créer des plats innovants qui célèbrent les saveurs de chaque saison.</p>
            <div className="row mt-4">
              <div className="col-md-6">
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-seedling text-success me-3"></i>
                  <span>Ingrédients frais et locaux</span>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-wine-glass-alt text-success me-3"></i>
                  <span>Carte des vins soigneusement sélectionnée</span>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-utensils text-success me-3"></i>
                  <span>Cuisine créative et raffinée</span>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-heart text-success me-3"></i>
                  <span>Ambiance chaleureuse et accueillante</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="row">
              <div className="col-6 mb-3">
                <div className="gallery-item">
                  <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Intérieur du restaurant" className="img-fluid rounded" />
                </div>
              </div>
              <div className="col-6 mb-3">
                <div className="gallery-item">
                  <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Plat du chef" className="img-fluid rounded" />
                </div>
              </div>
              <div className="col-6">
                <div className="gallery-item">
                  <img src="https://images.unsplash.com/photo-1554679665-f5537f187268?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="Dessert" className="img-fluid rounded" />
                </div>
              </div>
              <div className="col-6">
                <div className="gallery-item">
                  <img src="https://images.unsplash.com/photo-1519709042477-8de6eaf1fdc5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80" alt="Bar du restaurant" className="img-fluid rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;