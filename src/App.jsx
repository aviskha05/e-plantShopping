import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';

function LandingPage() {
  return (
    <div className="landing-wrapper">
      <div className="landing-overlay" />
      <div className="landing-content">
        <p className="landing-eyebrow">🌿 Est. 2024 · Curated Botanicals</p>
        <h1 className="landing-title">
          Paradise <em>Nursery</em>
        </h1>
        <p className="landing-description">
          We believe every home deserves a touch of green. Paradise Nursery brings you
          hand-selected houseplants that thrive indoors — from air-purifying champions to
          dramatic statement pieces that transform any room into a living sanctuary.
        </p>
        <AboutUs />
        <Link to="/products" className="btn-get-started">
          Shop the Collection →
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  );
}

export default App;
