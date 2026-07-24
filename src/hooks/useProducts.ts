import { useMemo } from 'react';
import { products } from '@/data/products';

export interface FilterState {
  category: string;
  ageGroup: string;
  priceRange: [number, number];
  brand: string;
  availability: string;
  sortBy: string;
  search: string;
}

export const defaultFilters: FilterState = {
  category: '',
  ageGroup: '',
  priceRange: [0, 10000],
  brand: '',
  availability: '',
  sortBy: 'popular',
  search: '',
};

export function useProducts(filters: FilterState) {
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.tags.some((tag) => tag.toLowerCase().includes(searchLower))
      );
    }

    // Category
    if (filters.category) {
      result = result.filter((p) => p.category === filters.category);
    }

    // Age Group
    if (filters.ageGroup) {
      result = result.filter((p) => p.ageGroup === filters.ageGroup);
    }

    // Brand
    if (filters.brand) {
      result = result.filter((p) => p.brand === filters.brand);
    }

    // Availability
    if (filters.availability) {
      result = result.filter((p) => p.availability === filters.availability);
    }

    // Price
    result = result.filter((p) => {
      if (p.price === null) return true; // Include null prices
      return p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1];
    });

    // Sort
    switch (filters.sortBy) {
      case 'newest':
        result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case 'price-low':
        result.sort((a, b) => {
          if (a.price === null) return 1;
          if (b.price === null) return -1;
          return a.price - b.price;
        });
        break;
      case 'price-high':
        result.sort((a, b) => {
          if (a.price === null) return 1;
          if (b.price === null) return -1;
          return b.price - a.price;
        });
        break;
      case 'popular':
      default:
        result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
        break;
    }

    return result;
  }, [filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== defaultFilters.category) count++;
    if (filters.ageGroup !== defaultFilters.ageGroup) count++;
    if (filters.brand !== defaultFilters.brand) count++;
    if (filters.availability !== defaultFilters.availability) count++;
    if (
      filters.priceRange[0] !== defaultFilters.priceRange[0] ||
      filters.priceRange[1] !== defaultFilters.priceRange[1]
    ) {
      count++;
    }
    if (filters.search !== defaultFilters.search) count++;
    return count;
  }, [filters]);

  return {
    filteredProducts,
    totalCount: filteredProducts.length,
    activeFilterCount,
  };
}
