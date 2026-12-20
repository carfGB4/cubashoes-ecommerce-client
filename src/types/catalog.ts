import type { Product, ProductCondition } from './domain.js';

export type ProductSort = 'featured' | 'newest' | 'price_asc' | 'price_desc' | 'name_asc';
export type ConditionFilter = '' | ProductCondition;

export interface CatalogFilters {
  q: string;
  brand: string;
  category: string;
  condition: ConditionFilter;
  size: string;
  minPrice: string;
  maxPrice: string;
  sort: ProductSort;
}

export type UpdateFilter = <K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) => void;

export interface CatalogState {
  filters: CatalogFilters;
  updateFilter: UpdateFilter;
  resetFilters: () => void;
  products: Product[];
  brands: string[];
  total: number;
  loading: boolean;
  loadError: string;
}
