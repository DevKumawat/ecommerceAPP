import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import styles from './ProductDetail.module.css';

const fallback = 'https://placehold.co/500x400?text=No+Image';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const { product, loading, error } = useProduct(Number(id));
  const [activeImg, setActiveImg] = useState(0);

  if (loading) return <Loader />;
  if (error || !product) {
    return (
      <div className={styles.page}>
        <p className={styles.error}>{error || 'Product not found'}</p>
        <button className={styles.backBtn} onClick={() => navigate('/')}>← Back to Home</button>
      </div>
    );
  }

  const images = product.images || [];
  const currentImg = images[activeImg] || fallback;
  const alreadyInCart = isInCart(product.id);

  const handleAdd = () => {
    if (alreadyInCart) return;
    addToCart(product);
  };

  return (
    <main className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate('/')}>
        ← Back to Home
      </button>

      <div className={styles.layout}>
        <div className={styles.gallery}>
          <img
            src={currentImg}
            alt={product.title}
            className={styles.mainImg}
            onError={(e) => { e.currentTarget.src = fallback; }}
          />
          {images.length > 1 && (
            <div className={styles.thumbs}>
              {images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt=""
                  className={index === activeImg ? styles.thumbActive : styles.thumbInactive}
                  onClick={() => setActiveImg(index)}
                  onError={(e) => { e.currentTarget.src = fallback; }}
                />
              ))}
            </div>
          )}
        </div>

        <div className={styles.info}>
          <span className={styles.categoryTag}>{product.category?.name}</span>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.price}>${product.price}</p>
          <p className={styles.desc}>{product.description}</p>

          <button
            className={alreadyInCart ? styles.addBtnInCart : styles.addBtn}
            onClick={handleAdd}
          >
            {alreadyInCart ? '✓ Already in Cart' : 'Add to My Cart'}
          </button>
        </div>
      </div>
    </main>
  );
};

export default ProductDetail;
