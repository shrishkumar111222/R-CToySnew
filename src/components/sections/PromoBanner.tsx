'use client';

import Link from 'next/link';
import { getWhatsAppUrl } from '@/data/siteConfig';

export default function PromoBanner() {
  const whatsappUrl = getWhatsAppUrl("Hi R C TOYS, I'd like to know about the latest promotions.");

  return (
    <section className="relative w-full bg-gradient-to-r from-primary to-primary-dark overflow-hidden py-20">
      {/* Decorative Floating Circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

      <div className="section-container section-padding relative z-10 flex flex-col items-center text-center space-y-6">
        <div className="text-6xl animate-bounce-subtle">
          🎁
        </div>
        
        <h2 className="font-outfit font-bold text-4xl md:text-5xl text-white max-w-2xl leading-tight">
          Make Every Occasion More Fun
        </h2>
        
        <p className="text-lg md:text-xl text-primary-50 max-w-xl">
          Discover the perfect gift for birthdays, celebrations, or just a special surprise. Explore our curated selection of top-quality toys!
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
          <Link 
            href="/shop"
            className="px-8 py-4 bg-white text-primary hover:bg-primary-50 rounded-lg font-bold transition-colors shadow-card hover:shadow-card-hover w-full sm:w-auto text-center"
          >
            Explore Gifts
          </Link>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-lg font-bold transition-colors w-full sm:w-auto text-center"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
