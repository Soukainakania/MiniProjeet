import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h5 className="mb-3">
              <i className="fas fa-utensils me-2 text-warning"></i>FreshMood Casablanca
            </h5>
            <p className="mb-2">
              <i className="fas fa-map-marker-alt me-2 text-warning"></i>
              123 Boulevard de la Corniche, Ain Diab, Casablanca
            </p>
            <p className="mb-2">
              <i className="fas fa-phone me-2 text-warning"></i>
              +212 5 22 25 36 47
            </p>
            <p className="mb-0 text-white-50">
              Une expérience culinaire marocaine authentique au cœur de Casablanca
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="social-links mb-3">
              <a href="#" className="text-white me-3"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-white me-3"><i className="fab fa-instagram"></i></a>
              <a href="#" className="text-white me-3"><i className="fab fa-tripadvisor"></i></a>
            </div>
            <p className="text-white-50 mb-0">&copy; 2024 FreshMood Casablanca. Tous droits réservés.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer