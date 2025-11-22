import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      text: "Une expérience culinaire exceptionnelle ! Le filet de bœuf était parfaitement cuit et l'ambiance du restaurant est à la fois élégante et chaleureuse.",
      author: "Chaimae Errachidi",
      rating: 5
    },
    {
      text: "Le service était impeccable et les plats créatifs. J'ai particulièrement apprécié le risotto aux cèpes, un vrai délice ! Nous reviendrons certainement.",
      author: "Jalil B.",
      rating: 4
    },
    {
      text: "Parfait pour une soirée en amoureux. L'ambiance est romantique, la carte des vins excellente et le personnel attentionné. Une adresse à recommander !",
      author: "Sarah K.",
      rating: 5
    }
  ];

  const Rating = ({ stars }) => {
    return (
      <div className="rating">
        {[...Array(stars)].map((_, i) => (
          <i key={i} className="fas fa-star text-warning"></i>
        ))}
      </div>
    );
  };

  return (
    <section id="avis" className="py-5 bg-light">
      <div className="container">
        <h2 className="section-title text-center mb-5">Ce que disent nos clients</h2>
        
        <div className="row">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="col-md-4">
              <div className="testimonial-card">
                <div className="testimonial-text">
                  "{testimonial.text}"
                </div>
                <div className="testimonial-author">- {testimonial.author}</div>
                <Rating stars={testimonial.rating} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;