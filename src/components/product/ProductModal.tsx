'use client';

import React, { useEffect } from 'react';
import { Product } from '@/data/products';
import { getWhatsAppUrl, getCallUrl, siteConfig } from '@/data/siteConfig';
import { getCategoryBySlug } from '@/data/categories';
import { getAgeGroupById } from '@/data/ageGroups';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  // Escape key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const category = getCategoryBySlug(product.category);
  const ageGroup = getAgeGroupById(product.ageGroup);
  
  const whatsappUrl = getWhatsAppUrl(
    siteConfig.whatsappMessages.product(product.name, `${siteConfig.seo.siteUrl}/product/${product.slug}`)
  );
  
  const callUrl = getCallUrl();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div 
        className="relative bg-white rounded-3xl shadow-modal w-full max-w-4xl max-h-full overflow-hidden flex flex-col md:flex-row animate-scale-in"
        role="dialog"
        aria-modal="true"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-text hover:bg-gray-100 transition-colors shadow-sm border border-border-light"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image Side */}
        <div className="w-full md:w-1/2 bg-surface-alt flex items-center justify-center p-8 min-h-[250px] md:min-h-full relative overflow-hidden border-b md:border-b-0 md:border-r border-border-light">
          {product.discount && (
             <div className="absolute top-6 left-6 z-10 bg-error text-white text-sm font-bold px-3 py-1.5 rounded-lg shadow-sm">
                {product.discount}% OFF
             </div>
          )}
          <span className="text-9xl opacity-40 animate-float select-none">
            {category?.icon || '🧸'}
          </span>
        </div>

        {/* Details Side */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto">
          <div className="flex gap-2 mb-3 flex-wrap">
            <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary-50 px-2.5 py-1 rounded-md">
              {category?.name || product.category}
            </span>
            {ageGroup && (
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${ageGroup.color}`}>
                {ageGroup.label}
              </span>
            )}
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-text mb-4 leading-tight">
            {product.name}
          </h2>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-text">
              {product.price ? `₹${product.price}` : 'Contact for Price'}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-text-lighter line-through font-medium">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          <div className="prose prose-sm text-text-light mb-8">
            <p className="leading-relaxed">{product.description}</p>
          </div>
          
          <div className="flex items-center gap-2 mb-8">
             <span className={`w-3 h-3 rounded-full ${
                product.availability === 'in-stock' ? 'bg-success' : 
                product.availability === 'limited' ? 'bg-warning' : 'bg-error'
              }`} />
              <span className="text-sm font-semibold text-text capitalize">
                {product.availability.replace('-', ' ')}
              </span>
          </div>

          <div className="mb-8">
            <h4 className="text-sm font-semibold text-text mb-3">Tags</h4>
            <div className="flex flex-wrap gap-2">
              {product.tags.map(tag => (
                <span key={tag} className="text-xs bg-surface-alt text-text-light font-medium px-3 py-1 rounded-lg border border-border">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-3 border-t border-border-light">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-whatsapp hover:bg-whatsapp-dark text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              Enquire Now
            </a>
            <a 
              href={callUrl}
              className="flex-1 bg-surface hover:bg-surface-alt text-text font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 border border-border transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Store
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
