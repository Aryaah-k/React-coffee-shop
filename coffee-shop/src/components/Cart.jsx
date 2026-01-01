import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import '../styles/cart.css';

export default function Cart() {
  const { cart, increaseQty, decreaseQty, totalPrice } = useContext(CartContext);
   
  if (!cart || cart.length === 0) {
    return (
      <div className="cart">
        <h2>Your Cart</h2>
        <p>Your cart is empty ☕</p>
      </div>
    );
  }
  
  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div key={item.name} className="cart-item">
          <img src={item.img} alt={item.name} />
          <div className="cart-info">
            <h4>{item.name}</h4>
            <p>{item.price}</p>
            {/* Quantity controls */}
            <div className="qty">
              <button onClick={() => decreaseQty(item.name)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => increaseQty(item.name)}>+</button>
            </div>
          </div>
        </div>
      ))}
      

      <h3 className="total">Total: ${totalPrice.toFixed(2)}</h3>
    </div>
  );
}