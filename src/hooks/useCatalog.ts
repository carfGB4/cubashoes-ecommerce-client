import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_FILTERS } from '../config/constants.js';
import { fetchBrands, fetchProducts } from '../services/productService.js';
import type { CatalogFilters, CatalogState, UpdateFilter } from '../types/catalog.js';
import type { Product } from '../types/domain.js';
import { getErrorMessage } from '../utils/errors.js';

/** Estado del catálogo: filtros, resultados remotos, marcas disponibles. */
export function useCatalog(): CatalogState {
  const [filters, setFilters] = useState<CatalogFilters>(DEFAULT_FILTERS);
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    (Object.entries(filters) as [string, string][]).forEach(([key, value]) => {
      if (value !== '') params.set(key, value);
    });
    return params.toString();
  }, [filters]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError('');
    void fetchProducts(queryString)
      .then((data) => {
        if (cancelled) return;
        setProducts(data.products);
        setTotal(data.total);
      })
      .catch((error: unknown) => { if (!cancelled) setLoadError(getErrorMessage(error)); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [queryString]);

  useEffect(() => {
    void fetchBrands()
      .then((data) => { setBrands(data.brands); })
      .catch(() => { setBrands([]); });
  }, []);

  const updateFilter: UpdateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  function resetFilters(): void {
    setFilters(DEFAULT_FILTERS);
  }

  return { filters, updateFilter, resetFilters, products, brands, total, loading, loadError };
}
