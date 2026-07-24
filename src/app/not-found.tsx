import Link from 'next/link';
import React from 'react';

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center section-padding text-center relative overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute top-1/4 left-1/4 animate-float text-4xl opacity-50">🧸</div>
      <div className="absolute bottom-1/4 right-1/4 animate-float text-4xl opacity-50" style={{ animationDelay: '1s' }}>🚗</div>
      <div className="absolute top-1/3 right-1/3 animate-float text-4xl opacity-50" style={{ animationDelay: '2s' }}>🧩</div>
      <div className="absolute bottom-1/3 left-1/3 animate-float text-4xl opacity-50" style={{ animationDelay: '1.5s' }}>🪁</div>

      <div className="relative z-10 max-w-lg mx-auto">
        <h1 className="text-8xl md:text-9xl font-black gradient-text mb-4">
          404
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold text-text mb-6">
          Oops! Toy Not Found
        </h2>
        <p className="text-text-light text-lg mb-8">
          It looks like this toy rolled under the couch! We couldn&apos;t find the page you&apos;re looking for.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/"
            className="px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors shadow-md hover:shadow-lg w-full sm:w-auto"
          >
            Go Home
          </Link>
          <Link 
            href="/products"
            className="px-8 py-3 bg-surface border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary-50 transition-colors w-full sm:w-auto"
          >
            Shop Toys
          </Link>
        </div>
      </div>
    </main>
  );
}
