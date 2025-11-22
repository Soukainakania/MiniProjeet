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
              <span>123 Boulevard de la Corniche, Ain Diab, Casablanca</span>
            </div>
            <div className="mb-3">
              <i className="fas fa-phone me-2 text-primary"></i>
              <span>+212 5 22 25 36 47</span>
            </div>
            <div className="mb-3">
              <i className="fas fa-envelope me-2 text-primary"></i>
              <span>contact@freshmood.ma</span>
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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.349434952909!2d-7.670722924115417!3d33.59324124182239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d3731f83a8a9%3A0x41c73ca5c4d2c3a2!2sCorniche%2C%20Casablanca!5e0!3m2!1sfr!2sma!4v1700000000000!5m2!1sfr!2sma" 
                style={{border: 0}} 
                allowFullScreen="" 
                loading="lazy"
                title="Carte de localisation FreshMood Casablanca"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;