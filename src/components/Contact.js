import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h3 className="section-title mb-4">Informations</h3>
            <div className="mb-3">
              <i className="fas fa-map-marker-alt me-2 text-primary"></i>
              <span>123 Avenue de la Gastronomie, 75008 Paris</span>
            </div>
            <div className="mb-3">
              <i className="fas fa-phone me-2 text-primary"></i>
              <span>01 23 45 67 89</span>
            </div>
            <div className="mb-3">
              <i className="fas fa-envelope me-2 text-primary"></i>
              <span>contact@freshmood.fr</span>
            </div>
            <div className="mb-3">
              <i className="fas fa-clock me-2 text-primary"></i>
              <div>
                <div>Lundi - Vendredi: 12h00 - 14h30, 19h00 - 22h30</div>
                <div>Samedi - Dimanche: 12h00 - 15h00, 19h00 - 23h00</div>
              </div>
            </div>
          </div>
          
          <div className="col-lg-8">
            <h3 className="section-title mb-4">Nous trouver</h3>
            <div className="ratio ratio-16x9">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.292292615509614!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1647535738623!5m2!1sfr!2sfr" 
                style={{border: 0}} 
                allowFullScreen="" 
                loading="lazy"
                title="Carte de localisation"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;