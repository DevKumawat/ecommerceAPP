import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import apiService from '../services/apiService';

export const useProduct = (id: number) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProduct = useCallback(async (productId: number) => {
    setLoading(true);
    setError('');
    try {
      const params = {
        url: `/products/${productId}`,
      };
      const res = await apiService.get<Product>(params.url);
      setProduct(res.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProduct(id);
  }, [id, fetchProduct]);

  return { product, loading, error };
};
