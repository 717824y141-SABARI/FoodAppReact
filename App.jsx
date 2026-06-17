import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './App.css';

import Nav from './component/Nav';
import Home from './component/Home';
import RestaurantPage from './component/RestaurantPage';
import CategoryPage from './component/CategoryPage';
import OfferSection from './component/OfferSection';
import TrackOrder from './component/TrackOrder';
import LoginSignup from './component/LoginSignup';

function App() {
  const [cart, setCart] = useState([]);

  return (
    <BrowserRouter>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/offers" element={<OfferSection />} />

        <Route path="/restaurants" element={<RestaurantPage />} />

        <Route
          path="/category/:name"
          element={
            <CategoryPage
              cart={cart}
              setCart={setCart}
            />
          }
        />

      <Route
  path="/track-order"
  element={
    <TrackOrder
      cart={cart}
      setCart={setCart}
    />
  }
/>
 

        <Route path="/login" element={<LoginSignup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;