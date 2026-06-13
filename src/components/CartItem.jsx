import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeItem, updateQuantity } from '../store/CartSlice';
import Navbar from './Navbar';

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [showModal, setShowModal] = useState(false);

  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleIncrease = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleDelete = (name) => {
    dispatch(removeItem(name));
  };

  return (
    <div className="cart-page">
      <Navbar />
      <div className="cart-hero">
        <h1>Your Cart</h1>
      </div>

      <div className="cart-container">
        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <h2>Your cart is empty 🌱</h2>
            <p>Head back to our collection to find something you'll love.</p>
            <br />
            <Link to="/products" className="btn-continue">Browse Plants</Link>
          </div>
        ) : (
          <>
            <div className="cart-summary-bar">
              <div className="cart-summary-stat">
                <span className="stat-value">{totalQty}</span>
                <span className="stat-label">Total Plants</span>
              </div>
              <div className="cart-summary-stat">
                <span className="stat-value">${totalCost.toFixed(2)}</span>
                <span className="stat-label">Total Cost</span>
              </div>
              <div className="cart-summary-actions">
                <Link to="/products" className="btn-continue">Continue Shopping</Link>
                <button className="btn-checkout" onClick={() => setShowModal(true)}>
                  Checkout
                </button>
              </div>
            </div>

            <div className="cart-items-list">
              {cartItems.map(item => (
                <div key={item.name} className="cart-item-card">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-unit">Unit price: ${item.price.toFixed(2)}</p>
                    <p className="cart-item-subtotal">
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <div className="cart-item-controls">
                    <div className="qty-controls">
                      <button className="qty-btn" onClick={() => handleDecrease(item)}>−</button>
                      <span className="qty-count">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => handleIncrease(item)}>+</button>
                    </div>
                    <button className="btn-delete" onClick={() => handleDelete(item.name)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h2>Coming Soon! 🌿</h2>
            <p>
              Checkout is on its way. In the meantime, keep filling your cart with beautiful plants!
            </p>
            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartItem;
