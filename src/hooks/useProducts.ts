import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import apiService from '../services/apiService';

export const useProducts = (categoryIds: number[]) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const key = categoryIds.sort().join(',');

  const fetchProducts = useCallback(async (ids: number[]) => {
    setLoading(true);
    setError('');
    try {
      let data: Product[];
      if (ids.length === 0) {
        const params = {
          url: '/products',
          config: { params: { offset: 0, limit: 30 } },
        };
        const res = await apiService.get<Product[]>(params.url, params.config);
        data = res.data;
      } else {
        const requests = ids.map((id) => {
          const params = {
            url: '/products',
            config: { params: { categoryId: id, offset: 0, limit: 30 } },
          };
          return apiService.get<Product[]>(params.url, params.config);
        });
        const responses = await Promise.all(requests);
        const merged = responses.flatMap((response) => response.data);
        const seen = new Set<number>();
        data = merged.filter((product) => {
          if (seen.has(product.id)) return false;
          seen.add(product.id);
          return true;
        });
      }
      setProducts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts(categoryIds);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return { products, loading, error };
};
