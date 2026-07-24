'use client';

import React from 'react';
import { Product } from '@/data/products';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  onQuickView: (p: Product) => void;
  isLoading?: boolean;
  emptyMessage?: string;
}

export function ProductGrid({ products, onQuickView, isLoading, emptyMessage = "No toys found matching your criteria." }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 border border-border h-[380px] flex flex-col gap-4">
            <div className="w-full aspect-square skeleton rounded-xl" />
            <div className="h-4 w-1/3 skeleton rounded mt-2" />
            <div className="h-6 w-3/4 skeleton rounded" />
            <div className="mt-auto h-10 w-full skeleton rounded-xl" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-surface-alt rounded-3xl border border-dashed border-border-light w-full">
        <span className="text-6xl mb-4">🔍</span>
        <h3 className="text-xl font-bold text-text mb-2">No toys found!</h3>
        <p className="text-text-light mb-6 max-w-md">
          {emptyMessage} Try adjusting your filters or search terms.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onQuickView={onQuickView} 
        />
      ))}
    </div>
  );
}
