import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItemRow from '../components/CartItem';
import styles from './Cart.module.css';

const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>Shopping Cart</h1>

      {items.length === 0 ? (
        <div className={styles.emptyBlock}>
          <div className={styles.emptyIcon}>🛒</div>
          <p className={styles.emptyText}>Your cart is empty</p>
          <button className={styles.shopBtn} onClick={() => navigate('/')}>
            Browse Products
          </button>
        </div>
      ) : (
        <>
          <p className={styles.subtitle}>{items.length} item{items.length > 1 ? 's' : ''} in your cart</p>
          <div className={styles.list}>
            {items.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onRemove={removeFromCart}
                onUpdateQty={updateQuantity}
              />
            ))}
          </div>

          <div className={styles.summary}>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Total</span>
              <span className={styles.summaryValue}>${totalPrice.toFixed(2)}</span>
            </div>
            <button className={styles.shopBtn} onClick={() => navigate('/')}>
              ← Continue Shopping
            </button>
          </div>
        </>
      )}
    </main>
  );
};

export default Cart;
