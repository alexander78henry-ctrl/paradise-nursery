
import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import {
  selectCartItems,
  selectCartTotal,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from './CartSlice';

import { Navbar } from './ProductList';

function CartItem() {
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);
  const totalAmount = useSelector(selectCartTotal);

  const handleCheckout = () => {
    alert('Coming Soon! Thank you for shopping with Paradise Nursery.');
  };

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.container}>
        <h1 style={styles.heading}>Your Shopping Cart 🛒</h1>

        {cartItems.length === 0 ? (
          <div style={styles.emptyCart}>
            <h2>Your cart is empty!</h2>
            <p>Discover our beautiful collection of houseplants.</p>

            <Link to="/plants" style={styles.continueButton}>
  Continue Shopping
</Link>
          </div>
        ) : (
          <>
            <div style={styles.items}>
              {cartItems.map((item) => (
                <div key={item.id} style={styles.card}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={styles.image}
                  />

                  <div style={styles.details}>
                    <h3>{item.name}</h3>

                    <p>
                      Unit Price: AED {item.price.toFixed(2)}
                    </p>

                    <p>
                      Total: AED {(item.price * item.quantity).toFixed(2)}
                    </p>

                    <div style={styles.quantityControls}>
                      <button
                        style={styles.quantityButton}
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          dispatch(decreaseQuantity(item.id))
                        }
                      >
                        −
                      </button>

                      <span style={styles.quantity}>
                        {item.quantity}
                      </span>

                      <button
                        style={styles.quantityButton}
                        onClick={() =>
                          dispatch(increaseQuantity(item.id))
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      style={styles.deleteButton}
                      onClick={() =>
                        dispatch(removeFromCart(item.id))
                      }
                    >
                      Delete Item
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.summary}>
              <h2>
                Grand Total: AED {totalAmount.toFixed(2)}
              </h2>

              <button
                style={styles.checkoutButton}
                onClick={handleCheckout}
              >
                Checkout
              </button>

              <a href="/plants" style={styles.continueButton}>
                Continue Shopping
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f4f8f1',
    fontFamily: 'Arial, sans-serif'
  },

  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '30px 20px'
  },

  heading: {
    textAlign: 'center',
    color: '#24552a',
    marginBottom: '30px'
  },

  emptyCart: {
    textAlign: 'center',
    padding: '50px 20px',
    backgroundColor: 'white',
    borderRadius: '12px'
  },

  items: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },

  card: {
    display: 'flex',
    alignItems: 'center',
    gap: '25px',
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 3px 10px rgba(0,0,0,0.08)',
    flexWrap: 'wrap'
  },

  image: {
    width: '150px',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '8px'
  },

  details: {
    flex: 1
  },

  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    margin: '12px 0'
  },

  quantityButton: {
    padding: '7px 15px',
    fontSize: '18px',
    cursor: 'pointer',
    border: '1px solid #2e7d32',
    borderRadius: '5px',
    backgroundColor: '#e8f5e9'
  },

  quantity: {
    fontWeight: 'bold',
    fontSize: '18px'
  },

  deleteButton: {
    backgroundColor: '#c62828',
    color: 'white',
    border: 'none',
    padding: '9px 15px',
    borderRadius: '5px',
    cursor: 'pointer'
  },

  summary: {
    textAlign: 'right',
    backgroundColor: 'white',
    padding: '25px',
    marginTop: '30px',
    borderRadius: '12px'
  },

  checkoutButton: {
    backgroundColor: '#2e7d32',
    color: 'white',
    padding: '13px 25px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    margin: '10px',
    fontSize: '16px'
  },

  continueButton: {
    display: 'inline-block',
    backgroundColor: '#e8f5e9',
    color: '#1b5e20',
    padding: '13px 20px',
    borderRadius: '6px',
    textDecoration: 'none',
    margin: '10px'
  }
};

export default CartItem;
