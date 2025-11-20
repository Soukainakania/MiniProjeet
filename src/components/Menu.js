import React from 'react';

const Menu = () => {
  const menuItems = {
    entrees: [
      { name: "Tartare de saumon bio", price: "18€", description: "Saumon frais, avocat, citron vert et fines herbes" },
      { name: "Foie gras maison", price: "22€", description: "Accompagné de pain d'épices et de chutney de figues" },
      { name: "Salade fraîcheur", price: "16€", description: "Mesclun, noix, fromage de chèvre et vinaigrette au miel" }
    ],
    plats: [
      { name: "Filet de bœuf Angus", price: "32€", description: "Sauce au poivre vert, gratin dauphinois et haricots verts" },
      { name: "Risotto aux cèpes", price: "24€", description: "Risotto crémeux aux cèpes de saison et parmesan" },
      { name: "Bar de ligne rôti", price: "28€", description: "Avec artichauts poivrades et sauce vierge au basilic" }
    ],
    desserts: [
      { name: "Fondant au chocolat", price: "10€", description: "Cœur coulant, glace vanille de Madagascar" },
      { name: "Tarte fine aux pommes", price: "9€", description: "Pommes caramélisées et sorbet calvados" },
      { name: "Assiette de fromages affinés", price: "12€", description: "Sélection de fromages locaux et confiture de figues" }
    ],
    boissons: [
      { name: "Vin rouge - Côte du Rhône", price: "7€", description: "Verre / 35€ Bouteille" },
      { name: "Vin blanc - Sancerre", price: "8€", description: "Verre / 40€ Bouteille" },
      { name: "Cocktail signature FreshMood", price: "12€", description: "Gin, basilic frais, citron vert et sirop d'agave" }
    ]
  };

  const MenuCategory = ({ title, items }) => (
    <div className="col-lg-6 menu-category">
      <h3 className="mb-4">{title}</h3>
      {items.map((item, index) => (
        <div key={index} className="menu-item">
          <div className="d-flex justify-content-between">
            <h5>{item.name}</h5>
            <span className="price-tag">{item.price}</span>
          </div>
          <p className="text-muted">{item.description}</p>
        </div>
      ))}
    </div>
  );

  return (
    <section id="menu" className="py-5 bg-light">
      <div className="container">
        <h2 className="section-title text-center mb-5">Notre Menu</h2>
        
        <div className="row">
          <MenuCategory title="Entrées" items={menuItems.entrees} />
          <MenuCategory title="Plats Principaux" items={menuItems.plats} />
          <MenuCategory title="Desserts" items={menuItems.desserts} />
          <MenuCategory title="Boissons" items={menuItems.boissons} />
        </div>
      </div>
    </section>
  );
};

export default Menu;