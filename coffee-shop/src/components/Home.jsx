import React from "react";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to CoffeeHouse</h1>
        <p>Discover the finest coffee blends and enjoy a perfect cup every day.</p>
        <a href="/menu" className="cta-button">Explore Our Menu</a>
      </section>

      <section className="features">
        <div className="feature">
          <h3>Premium Coffee</h3>
          <p>Only the best beans from around the world.</p>
        </div>
        <div className="feature">
          <h3>Cozy Ambiance</h3>
          <p>Relax in a comfortable and inviting environment.</p>
        </div>
        <div className="feature">
          <h3>Fast Delivery</h3>
          <p>Get your coffee delivered hot and fresh to your door.</p>
        </div>
      </section>
    </div>
  );
}
