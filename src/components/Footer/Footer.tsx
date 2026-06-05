import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const { totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <footer className={styles.footer} onClick={() => navigate('/cart')} role="status">
      <div className={styles.inner}>
        <span className={styles.label}>
          🛒 {totalItems} item{totalItems !== 1 ? 's' : ''} in cart
          <span className={styles.viewCart}>View Cart →</span>
        </span>
        <span className={styles.total}>${totalPrice.toFixed(2)}</span>
      </div>
    </footer>
  );
};

export default Footer;
