'use client';

import React, { useState, useMemo } from 'react';
import { Product, getBestSellers, getNewArrivals, getTrendingProducts, getFavoriteProducts } from '@/data/products';
import { ProductGrid } from '../product/ProductGrid';
import { ProductModal } from '../product/ProductModal';

type TabType = 'best' | 'new' | 'trending' | 'favorite';

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState<TabType>('best');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const displayedProducts = useMemo(() => {
    switch (activeTab) {
      case 'new': return getNewArrivals().slice(0, 8);
      case 'trending': return getTrendingProducts().slice(0, 8);
      case 'favorite': return getFavoriteProducts().slice(0, 8);
      case 'best':
      default: return getBestSellers().slice(0, 8);
    }
  }, [activeTab]);

  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="section-container section-padding">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
              Featured <span className="gradient-text">Toys</span>
            </h2>
            <p className="text-text-light max-w-2xl text-lg">
              Discover our most loved toys and exciting new arrivals carefully selected for you.
            </p>
          </div>

          <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
            <button
              onClick={() => setActiveTab('best')}
              className={`px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === 'best' ? 'bg-text text-white shadow-md' : 'bg-white text-text-light border border-border hover:border-text-lighter hover:bg-surface-alt'
              }`}
            >
              Best Sellers
            </button>
            <button
              onClick={() => setActiveTab('new')}
              className={`px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === 'new' ? 'bg-text text-white shadow-md' : 'bg-white text-text-light border border-border hover:border-text-lighter hover:bg-surface-alt'
              }`}
            >
              New Arrivals
            </button>
            <button
              onClick={() => setActiveTab('trending')}
              className={`px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === 'trending' ? 'bg-text text-white shadow-md' : 'bg-white text-text-light border border-border hover:border-text-lighter hover:bg-surface-alt'
              }`}
            >
              Trending
            </button>
            <button
              onClick={() => setActiveTab('favorite')}
              className={`px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeTab === 'favorite' ? 'bg-text text-white shadow-md' : 'bg-white text-text-light border border-border hover:border-text-lighter hover:bg-surface-alt'
              }`}
            >
              Customer Favourites
            </button>
          </div>
        </div>

        <ProductGrid 
          products={displayedProducts} 
          onQuickView={setSelectedProduct} 
        />

        <div className="mt-12 text-center">
          <a href="/products" className="inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-full transition-transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
            View All Toys
            <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

      </div>

      <ProductModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </section>
  );
}
