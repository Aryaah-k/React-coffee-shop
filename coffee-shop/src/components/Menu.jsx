import React, { useState } from 'react';
import '../styles/menu.css';

const categories = {
  Coffee: [
    {
      name: 'Espresso',
      description: 'Strong, bold, and aromatic.',
      price: '$3',
      img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&q=80',
    },
    {
      name: 'Cappuccino',
      description: 'Espresso with steamed milk and foam.',
      price: '$4',
      img: 'https://images.unsplash.com/photo-1710173472469-9d28e977914c?q=80&w=916&auto=format&fit=crop',
    },
  ],
  Tea: [
    {
      name: 'Green Tea',
      description: 'Fresh and soothing.',
      price: '$2.5',
      img: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?q=80&w=1170&auto=format&fit=crop',
    },
    {
      name: 'Chai Latte',
      description: 'Spiced tea with milk.',
      price: '$3.5',
      img: 'https://plus.unsplash.com/premium_photo-1672076780992-7629039b1739?q=80&w=687&auto=format&fit=crop',
    },
  ],
  Pastries: [
    {
      name: 'Croissant',
      description: 'Buttery and flaky.',
      price: '$2',
      img: 'https://plus.unsplash.com/premium_photo-1667797527523-fd1574038753?q=80&w=1170&auto=format&fit=crop',
    },
    {
      name: 'Muffin',
      description: 'Soft and sweet.',
      price: '$2.5',
      img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&q=80',
    },
  ],
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Coffee');

  // Simple add to cart handler
  const handleAddToCart = (item) => {
    alert(`${item.name} added to cart`);
    console.log('Added to cart:', item);
  };

  return (
    <div className="menu">
      <h2>Our Menu</h2>

      {/* Category buttons */}
      <div className="categories">
        {Object.keys(categories).map((cat) => (
          <button
            key={cat}
            className={activeCategory === cat ? 'active' : ''}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items */}
      <div className="menu-items">
        {categories[activeCategory].map((item, index) => (
          <div key={index} className="menu-item">
            <img src={item.img} alt={item.name} />

            <div className="item-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">{item.price}</p>

              <button
                className="add-btn"
                onClick={() => handleAddToCart(item)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
