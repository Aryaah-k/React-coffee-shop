import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";
import App from './App.jsx';
import { CartProvider } from './context/CartContext.jsx';
import './styles/header.css';
import './styles/footer.css';
import './styles/home.css';
import './styles/menu.css';
import './styles/about.css';
import './styles/cart.css';


createRoot(document.getElementById('root')).render(
  <CartProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </CartProvider>
);
