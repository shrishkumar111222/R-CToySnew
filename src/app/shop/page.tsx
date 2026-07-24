"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductModal } from "@/components/product/ProductModal";
import { FilterPanel } from "@/components/product/FilterPanel";
import { SearchBar } from "@/components/product/SearchBar";
import { useProducts, defaultFilters } from "@/hooks/useProducts";
import type { FilterState } from "@/hooks/useProducts";
import type { Product } from "@/data/products";

function ShopContent() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<FilterState>(() => {
    const category = searchParams.get("category") || "";
    const age = searchParams.get("age") || "";
    const tag = searchParams.get("tag") || "";
    const search = searchParams.get("q") || "";

    let sortBy = defaultFilters.sortBy;
    if (tag === "new-arrivals") sortBy = "newest";
    if (tag === "best-sellers") sortBy = "popular";

    return {
      ...defaultFilters,
      category,
      ageGroup: age,
      sortBy,
      search,
    };
  });

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { filteredProducts, totalCount, activeFilterCount } = useProducts(filters);

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Page Header */}
      <div className="bg-white border-b border-border">
        <div className="section-container section-padding py-8 md:py-12">
          <h1 className="font-outfit font-bold text-3xl md:text-4xl text-text-primary mb-2">
            Shop Toys
          </h1>
          <p className="text-text-light text-lg">
            Browse our collection of toys, games and gifts for kids of every age.
          </p>
        </div>
      </div>

      <div className="section-container section-padding py-8">
        {/* Search + Filter Toggle Row */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <SearchBar
              value={filters.search}
              onChange={(search) => setFilters((prev) => ({ ...prev, search }))}
              placeholder="Search toys by name..."
            />
          </div>
          <div className="flex items-center gap-3">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="md:hidden flex items-center gap-2 px-4 py-3 bg-white border border-border rounded-xl text-text-primary font-medium hover:border-primary transition-colors"
              aria-label="Open filters"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Results count */}
            <span className="text-text-light text-sm whitespace-nowrap">
              {totalCount} {totalCount === 1 ? "toy" : "toys"} found
            </span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="flex gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className="hidden md:block flex-shrink-0">
            <FilterPanel
              filters={filters}
              onFilterChange={setFilters}
            />
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            <ProductGrid
              products={filteredProducts}
              onQuickView={handleQuickView}
              emptyMessage={
                filters.search
                  ? `No toys found for "${filters.search}". Try a different search term.`
                  : "No toys match your current filters. Try adjusting your selection."
              }
            />
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <FilterPanel
        filters={filters}
        onFilterChange={setFilters}
        isMobileOpen={mobileFilterOpen}
        onMobileClose={() => setMobileFilterOpen(false)}
      />

      {/* Product Quick View Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={modalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-text-light">Loading toys...</p>
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
