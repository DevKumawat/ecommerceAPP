import { useState, useEffect, useCallback } from 'react';
import { Category } from '../types';
import apiService from '../services/apiService';

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        url: '/categories',
      };
      const res = await apiService.get<Category[]>(params.url);
      setCategories(res.data);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return { categories, loading };
};
