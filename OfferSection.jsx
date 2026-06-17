import React from "react";

function OfferSection() {
  const offers = [
    {
      title: "🍔 Burger Blast",
      discount: "50% OFF",
      image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg"
    },
    {
      title: "🍕 Pizza Party",
      discount: "Buy 1 Get 1 FREE",
      image: "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg"
    },
    {
      title: "☕ Coffee Combo",
      discount: "30% OFF",
      image: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg"
    },
    {
      title: "🍟 Fries Festival",
      discount: "40% OFF",
      image: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg"
    },
    {
      title: "🍰 Dessert Delight",
      discount: "25% OFF",
      image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg"
    },
    {
      title: "🥤 Cool Drinks",
      discount: "35% OFF",
      image: "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg"
    }
  ];

  return (
    <div className="offers-page">
      <h1 className="offer-title">
        🎉 MEGA FOOD FESTIVAL OFFERS 🎉
      </h1>
      <div className="stickers">
        🔥 HOT DEALS 🔥 🌟 BEST SELLERS 🌟 🎁 FREE DELIVERY 🎁
      </div>

      <div className="offer-grid">
        {offers.map((offer, index) => (
          <div key={index} className="offer-box">
            <img src={offer.image} alt={offer.title} />
            <h2>{offer.title}</h2>
            <h3>{offer.discount}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OfferSection;