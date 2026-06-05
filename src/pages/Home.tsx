import React, { useMemo, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import Loader from '../components/Loader';
import styles from './Home.module.css';

const parseCategories = (search: string): number[] => {
  const params = new URLSearchParams(search);
  const val = params.get('categories');
  if (!val) return [];
  return val.split(',').map(Number).filter(Boolean);
};

const parseSort = (search: string): string => {
  return new URLSearchParams(search).get('sort') || '';
};

const Home: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedCategories = useMemo(() => parseCategories(location.search), [location.search]);
  const sortBy = useMemo(() => parseSort(location.search), [location.search]);

  const { products, loading, error } = useProducts(selectedCategories);
  const { categories, loading: catLoading } = useCategories();

  const updateUrl = useCallback(
    (cats: number[], sort: string) => {
      const params = new URLSearchParams();
      if (cats.length > 0) params.set('categories', cats.join(','));
      if (sort) params.set('sort', sort);
      const qs = params.toString();
      navigate(qs ? `?${qs}` : '/', { replace: false });
    },
    [navigate]
  );

  const handleToggleCategory = useCallback(
    (id: number) => {
      const next = selectedCategories.includes(id)
        ? selectedCategories.filter((categoryId) => categoryId !== id)
        : [...selectedCategories, id];
      updateUrl(next, sortBy);
    },
    [selectedCategories, sortBy, updateUrl]
  );

  const handleSortChange = useCallback(
    (value: string) => {
      updateUrl(selectedCategories, value);
    },
    [selectedCategories, updateUrl]
  );

  const sorted = useMemo(() => {
    const list = [...products];
    switch (sortBy) {
      case 'price_asc':
        return list.sort((first, second) => first.price - second.price);
      case 'price_desc':
        return list.sort((first, second) => second.price - first.price);
      case 'name_asc':
        return list.sort((first, second) => first.title.localeCompare(second.title));
      default:
        return list;
    }
  }, [products, sortBy]);

  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>Discover Products</h1>
      <p className={styles.pageSubtitle}>Browse our curated collection</p>

      <div className={styles.layout}>
        <CategoryFilter
          categories={categories}
          selected={selectedCategories}
          onToggle={handleToggleCategory}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          loading={catLoading}
        />

        <section className={styles.content}>
          {loading && <Loader />}

          {error && <p className={styles.error}>{error}</p>}

          {!loading && !error && sorted.length === 0 && (
            <p className={styles.empty}>No products found for the selected filters.</p>
          )}

          {!loading && sorted.length > 0 && (
            <>
              <p className={styles.resultsCount}>{sorted.length} products</p>
              <div className={styles.grid}>
                {sorted.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
};

export default Home;
