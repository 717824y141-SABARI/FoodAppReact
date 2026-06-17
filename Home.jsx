import React from "react";

function Home() {
  return (
    <div className="home-container">

      <div className="hero-section">
        <div className="hero-content">
          <h1 className="cafe-title">
            ☕ S&A CAFE
          </h1>

          <p className="tagline">
            Where Every Sip Tells a Story & Every Bite Creates a Memory.
          </p>

          <div className="quotes">
            <p>✨ Fresh Ingredients. Extraordinary Taste.</p>
            <p>🍔 Crafted With Passion, Served With Love.</p>
            <p>☕ Life Happens, Coffee Helps.</p>
          </div>
        </div>

        <img
          src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg"
          alt="S&A Cafe"
          className="hero-image"
        />
      </div>

      <div className="speciality-section">
        <h2>🌟 Our Specialities</h2>

        <div className="speciality-cards">
          <div className="special-card">
            🍔
            <h3>Premium Burgers</h3>
            <p>Juicy burgers made with fresh ingredients.</p>
          </div>

          <div className="special-card">
            ☕
            <h3>Signature Coffee</h3>
            <p>Rich aroma and unforgettable flavor.</p>
          </div>

          <div className="special-card">
            🍰
            <h3>Delicious Desserts</h3>
            <p>Sweet moments crafted every day.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;