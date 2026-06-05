import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types';
import styles from './ProductCard.module.css';

interface Props {
  product: Product;
}

const fallback = 'https://placehold.co/400x300?text=No+Image';

const ProductCard: React.FC<Props> = ({ product }) => {
  const imgSrc = product.images?.[0] || fallback;

  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      <div className={styles.imgWrap}>
        <img
          src={imgSrc}
          alt={product.title}
          className={styles.img}
          onError={(e) => { e.currentTarget.src = fallback; }}
        />
      </div>
      <div className={styles.info}>
        <p className={styles.category}>{product.category?.name}</p>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.priceRow}>
          <p className={styles.price}>${product.price}</p>
          <span className={styles.viewBtn}>View →</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
