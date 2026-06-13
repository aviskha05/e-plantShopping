import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {
  const location = useLocation();
  const cartItems = useSelector(state => state.cart.items);
  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🌿 <span>Paradise</span> Nursery
      </Link>
      <ul className="navbar-links">
        <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
        <li><Link to="/products" className={location.pathname === '/products' ? 'active' : ''}>Plants</Link></li>
        <li>
          <Link to="/cart" className="cart-icon-btn">
            🛒
            {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
