'use client';

import Link from 'next/link';
import { siteConfig, getWhatsAppUrl, getDirectionsUrl } from '@/data/siteConfig';

export default function Hero() {
  const whatsappUrl = getWhatsAppUrl(siteConfig.whatsappMessages.general);
  const directionsUrl = getDirectionsUrl();

  return (
    <section className="relative w-full min-h-auto lg:min-h-[85vh] flex items-center bg-gradient-to-b from-white to-primary-50 overflow-hidden">
      <div className="section-container section-padding py-12 lg:py-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        
        {/* Text Column */}
        <div className="w-full lg:w-1/2 flex flex-col items-start space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary rounded-full font-semibold border border-primary-100 animate-slide-down">
            <span>🎯</span>
            <span>Vijayawada&apos;s Favourite Toy Store</span>
          </div>
          
          <h1 className="font-outfit font-extrabold text-4xl md:text-5xl lg:text-6xl text-text-primary leading-tight">
            {siteConfig.tagline}
          </h1>
          
          <p className="text-lg text-text-light max-w-xl">
            {siteConfig.description}
          </p>
          
          <div className="flex flex-wrap items-center gap-4 pt-4 w-full">
            <Link 
              href="/shop" 
              className="px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-lg font-bold transition-colors shadow-card hover:shadow-card-hover flex-1 md:flex-none text-center"
            >
              SHOP TOYS
            </Link>
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-whatsapp hover:bg-whatsapp-dark text-white rounded-lg font-bold transition-colors shadow-card hover:shadow-card-hover flex items-center justify-center gap-2 flex-1 md:flex-none text-center"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              WHATSAPP US
            </a>
            <a 
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-primary text-primary hover:bg-primary-50 rounded-lg font-bold transition-colors w-full md:w-auto text-center"
            >
              GET DIRECTIONS
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-6 w-full">
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-md shadow-sm text-sm font-medium border border-border-light text-text-light">
              <span>⭐</span> {siteConfig.google.rating} Rating
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-md shadow-sm text-sm font-medium border border-border-light text-text-light">
              <span>📝</span> {siteConfig.google.reviewCount}+ Reviews
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-md shadow-sm text-sm font-medium border border-border-light text-text-light">
              <span>🎁</span> Wide Collection
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-md shadow-sm text-sm font-medium border border-border-light text-text-light">
              <span>📍</span> Vijayawada
            </span>
          </div>
        </div>
        
        {/* Visual Column */}
        <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-[600px] flex items-center justify-center z-0">
          {/* Large Gradient Circle Background */}
          <div className="absolute inset-0 m-auto w-4/5 aspect-square bg-gradient-to-br from-primary-100 to-secondary-50 rounded-full animate-pulse-ring opacity-70"></div>
          
          {/* Main Visual Placeholder */}
          <div className="relative w-3/4 aspect-square bg-white rounded-3xl shadow-modal border-4 border-white flex items-center justify-center z-10 overflow-hidden">
            <span className="text-6xl animate-bounce-subtle">🎁</span>
          </div>

          {/* Floating Emojis */}
          <div className="absolute top-[10%] left-[10%] text-5xl animate-float z-20" style={{ animationDelay: '0s' }}>🚗</div>
          <div className="absolute top-[20%] right-[15%] text-5xl animate-float z-20" style={{ animationDelay: '0.5s' }}>🧸</div>
          <div className="absolute bottom-[20%] left-[15%] text-5xl animate-float z-20" style={{ animationDelay: '1s' }}>🎲</div>
          <div className="absolute bottom-[10%] right-[10%] text-5xl animate-float z-20" style={{ animationDelay: '1.5s' }}>🧩</div>
          <div className="absolute top-[50%] left-[5%] text-4xl animate-float z-20" style={{ animationDelay: '2s' }}>🎨</div>
          <div className="absolute top-[60%] right-[5%] text-4xl animate-float z-20" style={{ animationDelay: '2.5s' }}>🤖</div>
        </div>

      </div>
    </section>
  );
}
