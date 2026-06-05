import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './Header.module.css';

const Header: React.FC = () => {
  const { totalItems } = useCart();

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Shop<span className={styles.logoAccent}>Kart</span>
      </Link>
      <nav className={styles.nav}>
        <Link to="/" className={styles.navLink}>Home</Link>
        <Link to="/cart" className={styles.cartLink}>
          <span className={styles.cartIcon}>🛒</span>
          Cart
          {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
        </Link>
      </nav>
    </header>
  );
};

export default Header;
