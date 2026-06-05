import React, { useState } from 'react';
import { Category } from '../../types';
import styles from './CategoryFilter.module.css';

interface Props {
  categories: Category[];
  selected: number[];
  onToggle: (id: number) => void;
  sortBy: string;
  onSortChange: (val: string) => void;
  loading: boolean;
}

const CategoryFilter: React.FC<Props> = ({
  categories,
  selected,
  onToggle,
  sortBy,
  onSortChange,
  loading,
}) => {
  const [open, setOpen] = useState(false);

  if (loading) return null;

  return (
    <aside className={styles.sidebar}>
      <button
        className={styles.toggleBtn}
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle filters"
      >
        {open ? '✕ Close Filters' : '☰ Filters'}
        {selected.length > 0 && <span className={styles.badge}>{selected.length}</span>}
      </button>

      <div className={`${styles.filterBody} ${open ? styles.filterBodyOpen : ''}`}>
      <h3 className={styles.heading}>Categories</h3>
      <div className={styles.list}>
        {categories.map((cat) => {
          const active = selected.includes(cat.id);
          return (
            <label key={cat.id} className={styles.item}>
              <input
                type="checkbox"
                checked={active}
                onChange={() => onToggle(cat.id)}
                className={styles.checkbox}
              />
              <span className={active ? styles.labelActive : styles.labelText}>
                {cat.name}
              </span>
            </label>
          );
        })}
      </div>

      <h3 className={styles.headingSort}>Sort By</h3>
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className={styles.select}
      >
        <option value="">Default</option>
        <option value="price_asc">Price: Low → High</option>
        <option value="price_desc">Price: High → Low</option>
        <option value="name_asc">Name: A → Z</option>
      </select>
      </div>
    </aside>
  );
};

export default CategoryFilter;
