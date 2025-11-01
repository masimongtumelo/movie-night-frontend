import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CustomNavbar from './components/Navbar';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';
import RestaurantDetail from './pages/RestaurantDetail';
import MyReviews from './pages/MyReviews';
import AddReview from './pages/AddReview';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App restaurant-night-theme">
        <CustomNavbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/restaurants/:id" element={<RestaurantDetail />} />
            <Route path="/my-reviews" element={<MyReviews />} />
            <Route path="/add-review" element={<AddReview />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;