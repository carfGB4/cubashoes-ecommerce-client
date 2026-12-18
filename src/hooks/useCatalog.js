import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_FILTERS } from '../config/constants.js';
import { fetchBrands, fetchProducts } from '../services/productService.js';

/** Estado del catálogo: filtros, resultados remotos, marcas disponibles. */
export function useCatalog() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => { if (value !== '') params.set(key, value); });
    return params.toString();
  }, [filters]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError('');
    fetchProducts(queryString)
      .then((data) => {
        if (cancelled) return;
        setProducts(data.products || []);
        setTotal(data.total || 0);
      })
      .catch((error) => { if (!cancelled) setLoadError(error.message); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [queryString]);

  useEffect(() => {
    fetchBrands()
      .then((data) => setBrands(data.brands || []))
      .catch(() => setBrands([]));
  }, []);

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  return { filters, updateFilter, resetFilters, products, brands, total, loading, loadError };
}
