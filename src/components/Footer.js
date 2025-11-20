import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h4 className="mb-4">
              <i className="fas fa-leaf me-2"></i>FreshMood
            </h4>
            <p>Une expérience culinaire unique alliant fraîcheur, créativité et convivialité.</p>
            <div className="social-icons">
              <a href="https://facebook.com" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
              <a href="https://instagram.com" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://twitter.com" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
              <a href="https://tripadvisor.com" aria-label="TripAdvisor"><i className="fab fa-tripadvisor"></i></a>
            </div>
          </div>
          
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h5 className="mb-4">Liens rapides</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#accueil" className="text-light text-decoration-none">Accueil</a></li>
              <li className="mb-2"><a href="#menu" className="text-light text-decoration-none">Menu</a></li>
              <li className="mb-2"><a href="#reservation" className="text-light text-decoration-none">Réservation</a></li>
              <li className="mb-2"><a href="#avis" className="text-light text-decoration-none">Avis clients</a></li>
              <li className="mb-2"><a href="#contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </div>
          
          <div className="col-lg-4">
            <h5 className="mb-4">Newsletter</h5>
            <p>Inscrivez-vous à notre newsletter pour recevoir nos actualités et offres spéciales.</p>
            <div className="input-group mb-3">
              <input type="email" className="form-control" placeholder="Votre email" />
              <button className="btn btn-primary" type="button">S'inscrire</button>
            </div>
          </div>
        </div>
        
        <hr className="my-4 bg-light" />
        
        <div className="text-center">
          <p className="mb-0">&copy; 2023 FreshMood. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;