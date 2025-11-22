import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Reservation from './components/Reservation';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <About />
                <Menu />
                <Reservation />
                <Testimonials />
                <Contact />
              </>
            } />
            {/* Ajouter d'autres routes si nécessaire */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
