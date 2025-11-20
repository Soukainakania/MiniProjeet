import React, { useState } from 'react';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '2',
    date: '',
    time: '19:00',
    specialRequests: ''
  });
  
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowConfirmation(true);
    
    // Réinitialiser le formulaire
    setFormData({
      name: '',
      email: '',
      phone: '',
      guests: '2',
      date: '',
      time: '19:00',
      specialRequests: ''
    });
    
    // Faire défiler jusqu'à la confirmation
    setTimeout(() => {
      document.getElementById('reservationConfirmation').scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Définir la date minimale (aujourd'hui)
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="reservation" className="py-5">
      <div className="container">
        <h2 className="section-title text-center mb-5">Réserver une table</h2>
        
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="reservation-form">
              <form id="reservationForm" onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label">Nom complet</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="name" 
                      value={formData.name}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      id="email" 
                      value={formData.email}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                </div>
                
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="phone" className="form-label">Téléphone</label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      id="phone" 
                      value={formData.phone}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="guests" className="form-label">Nombre de personnes</label>
                    <select 
                      className="form-select" 
                      id="guests" 
                      value={formData.guests}
                      onChange={handleChange}
                      required
                    >
                      <option value="1">1 personne</option>
                      <option value="2">2 personnes</option>
                      <option value="3">3 personnes</option>
                      <option value="4">4 personnes</option>
                      <option value="5">5 personnes</option>
                      <option value="6">6 personnes</option>
                      <option value="7">7 personnes</option>
                      <option value="8">8 personnes</option>
                      <option value="9">9 personnes</option>
                      <option value="10">10 personnes</option>
                    </select>
                  </div>
                </div>
                
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="date" className="form-label">Date</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      id="date" 
                      value={formData.date}
                      onChange={handleChange}
                      min={today}
                      required 
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="time" className="form-label">Heure</label>
                    <select 
                      className="form-select" 
                      id="time" 
                      value={formData.time}
                      onChange={handleChange}
                      required
                    >
                      <option value="12:00">12:00</option>
                      <option value="12:30">12:30</option>
                      <option value="13:00">13:00</option>
                      <option value="13:30">13:30</option>
                      <option value="19:00">19:00</option>
                      <option value="19:30">19:30</option>
                      <option value="20:00">20:00</option>
                      <option value="20:30">20:30</option>
                      <option value="21:00">21:00</option>
                    </select>
                  </div>
                </div>
                
                <div className="mb-3">
                  <label htmlFor="specialRequests" className="form-label">Demandes spéciales (optionnel)</label>
                  <textarea 
                    className="form-control" 
                    id="specialRequests" 
                    rows="3"
                    value={formData.specialRequests}
                    onChange={handleChange}
                  ></textarea>
                </div>
                
                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg">Réserver maintenant</button>
                </div>
                
                {showConfirmation && (
                  <div id="reservationConfirmation" className="reservation-confirmation" style={{display: 'block'}}>
                    <h5>Merci pour votre réservation !</h5>
                    <p>Nous avons bien reçu votre demande de réservation et vous enverrons une confirmation par email dans les plus brefs délais.</p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;