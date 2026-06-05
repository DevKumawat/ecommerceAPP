import React from 'react';
import { CartItem as CartItemType } from '../../types';
import styles from './CartItem.module.css';

interface Props {
  item: CartItemType;
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, qty: number) => void;
}

const fallback = 'https://placehold.co/80x80?text=No+Image';

const CartItemRow: React.FC<Props> = ({ item, onRemove, onUpdateQty }) => {
  const { product, quantity } = item;
  const imgSrc = product.images?.[0] || fallback;

  return (
    <div className={styles.row}>
      <img
        src={imgSrc}
        alt={product.title}
        className={styles.img}
        onError={(e) => { e.currentTarget.src = fallback; }}
      />
      <div className={styles.details}>
        <h4 className={styles.name}>{product.title}</h4>
        <p className={styles.price}>${product.price}</p>
      </div>
      <div className={styles.qtySection}>
        <button
          className={styles.qtyBtn}
          onClick={() => onUpdateQty(product.id, quantity - 1)}
          disabled={quantity <= 1}
        >
          −
        </button>
        <span className={styles.qtyVal}>{quantity}</span>
        <button
          className={styles.qtyBtn}
          onClick={() => onUpdateQty(product.id, quantity + 1)}
        >
          +
        </button>
      </div>
      <p className={styles.lineTotal}>${(product.price * quantity).toFixed(2)}</p>
      <button className={styles.removeBtn} onClick={() => onRemove(product.id)}>
        ✕
      </button>
    </div>
  );
};

export default CartItemRow;
