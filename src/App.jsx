
import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import './App.css';
import ProductList from './ProductList';
import CartItem from './CartItem';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>

        <p>
          Bring nature into your home with our beautiful
          collection of indoor plants. Discover greenery
          that makes every space feel alive.
        </p>

        <button
          className="get-started-btn"
          onClick={() => navigate('/plants')}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/plants" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  );
}

export default App;
