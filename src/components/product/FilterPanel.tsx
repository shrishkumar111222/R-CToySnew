'use client';

import React from 'react';
import { FilterState, defaultFilters } from '@/hooks/useProducts';
import { categories } from '@/data/categories';
import { ageGroups } from '@/data/ageGroups';
import { SearchBar } from './SearchBar';

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (f: FilterState) => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

function PanelContentInner({
  filters,
  updateFilter,
  clearFilters,
  hasActiveFilters,
}: {
  filters: FilterState;
  updateFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  clearFilters: () => void;
  hasActiveFilters: boolean;
}) {
  return (
    <div className="flex flex-col gap-6 h-full overflow-y-auto no-scrollbar pb-20 md:pb-0">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-text">Filters</h2>
        {hasActiveFilters && (
          <button 
            onClick={clearFilters}
            className="text-sm text-primary font-bold hover:underline"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Search */}
      <div className="md:hidden">
        <SearchBar 
          value={filters.search} 
          onChange={(v) => updateFilter('search', v)} 
        />
      </div>

      {/* Sort By */}
      <div>
        <h3 className="text-sm font-bold text-text mb-3">Sort By</h3>
        <select 
          value={filters.sortBy}
          onChange={(e) => updateFilter('sortBy', e.target.value)}
          className="w-full bg-surface-alt border border-border rounded-xl px-4 py-3 text-sm font-medium text-text focus:outline-none focus:border-primary appearance-none cursor-pointer"
        >
          <option value="popular">Popularity</option>
          <option value="newest">Newest Arrivals</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-bold text-text mb-3">Category</h3>
        <div className="flex flex-col gap-1.5">
          <button
            onClick={() => updateFilter('category', '')}
            className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm transition-colors ${
              filters.category === '' ? 'bg-primary-50 text-primary font-bold' : 'hover:bg-surface-alt text-text-light font-medium'
            }`}
          >
            <span>All Categories</span>
          </button>
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => updateFilter('category', c.slug)}
              className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm transition-colors ${
                filters.category === c.slug ? 'bg-primary-50 text-primary font-bold' : 'hover:bg-surface-alt text-text-light font-medium'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-lg">{c.icon}</span> {c.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Age Groups */}
      <div>
        <h3 className="text-sm font-bold text-text mb-3">Age Group</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => updateFilter('ageGroup', '')}
            className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
              filters.ageGroup === '' 
                ? 'bg-text text-white border-text' 
                : 'bg-white text-text-light border-border hover:border-text-lighter'
            }`}
          >
            Any Age
          </button>
          {ageGroups.map(a => (
            <button
              key={a.id}
              onClick={() => updateFilter('ageGroup', a.slug)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                filters.ageGroup === a.slug 
                  ? 'bg-text text-white border-text' 
                  : 'bg-white text-text-light border-border hover:border-text-lighter'
              }`}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
      
      {/* Availability */}
      <div>
        <h3 className="text-sm font-bold text-text mb-3">Availability</h3>
        <div className="flex flex-col gap-3">
           <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="radio" 
                name="availability" 
                checked={filters.availability === ''} 
                onChange={() => updateFilter('availability', '')}
                className="w-4 h-4 text-primary accent-primary cursor-pointer"
              />
              <span className="text-sm font-medium text-text-light group-hover:text-text transition-colors">Show All</span>
           </label>
           <label className="flex items-center gap-3 cursor-pointer group">
              <input 
                type="radio" 
                name="availability" 
                checked={filters.availability === 'in-stock'} 
                onChange={() => updateFilter('availability', 'in-stock')}
                className="w-4 h-4 text-primary accent-primary cursor-pointer"
              />
              <span className="text-sm font-medium text-text-light group-hover:text-text transition-colors">In Stock Only</span>
           </label>
        </div>
      </div>
    </div>
  );
}

export function FilterPanel({ filters, onFilterChange, isMobileOpen, onMobileClose }: FilterPanelProps) {
  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFilterChange(defaultFilters);
  };

  const hasActiveFilters = 
    filters.category !== '' || 
    filters.ageGroup !== '' || 
    filters.search !== '' ||
    filters.availability !== '' ||
    filters.sortBy !== 'popular';

  const contentProps = { filters, updateFilter, clearFilters, hasActiveFilters };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 bg-white rounded-3xl p-6 border border-border shadow-sm h-fit sticky top-24 shrink-0">
        <PanelContentInner {...contentProps} />
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden flex flex-col justify-end">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={onMobileClose}
            aria-hidden="true"
          />
          <div className="bg-white w-full h-[85vh] rounded-t-3xl p-6 relative z-10 flex flex-col animate-slide-up shadow-modal">
            <div className="w-12 h-1.5 bg-border rounded-full mx-auto mb-6 shrink-0" />
            <PanelContentInner {...contentProps} />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-border">
              <button 
                onClick={onMobileClose}
                className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm"
              >
                Show Results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
