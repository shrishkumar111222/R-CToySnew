'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig, getWhatsAppUrl } from '@/data/siteConfig';

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.05)] pb-safe">
      <div className="flex justify-around items-center px-2 py-2">
        {/* Home */}
        <Link href="/" className="flex flex-col items-center justify-center space-y-1 p-2 w-16">
          <svg viewBox="0 0 24 24" fill={pathname === '/' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`w-6 h-6 ${pathname === '/' ? 'text-[var(--color-primary)]' : 'text-gray-500'}`}>
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <span className={`text-[10px] font-medium ${pathname === '/' ? 'text-[var(--color-primary)]' : 'text-gray-500'}`}>Home</span>
        </Link>

        {/* Categories */}
        <Link href="/#categories" className="flex flex-col items-center justify-center space-y-1 p-2 w-16">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-gray-500">
            <rect x="3" y="3" width="7" height="7"></rect>
            <rect x="14" y="3" width="7" height="7"></rect>
            <rect x="14" y="14" width="7" height="7"></rect>
            <rect x="3" y="14" width="7" height="7"></rect>
          </svg>
          <span className="text-[10px] font-medium text-gray-500">Categories</span>
        </Link>

        {/* Search */}
        <Link href="/shop" className="flex flex-col items-center justify-center space-y-1 p-2 w-16">
          <div className="bg-[var(--color-primary)] text-white p-2 rounded-full shadow-md -mt-6">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <span className="text-[10px] font-medium text-gray-500 mt-1">Search</span>
        </Link>

        {/* WhatsApp */}
        <a href={getWhatsAppUrl(siteConfig.whatsappMessages.general)} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center space-y-1 p-2 w-16">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-[#25D366]">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
          <span className="text-[10px] font-medium text-gray-500">WhatsApp</span>
        </a>

        {/* Contact */}
        <Link href="/#contact" className="flex flex-col items-center justify-center space-y-1 p-2 w-16">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-gray-500">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
          <span className="text-[10px] font-medium text-gray-500">Contact</span>
        </Link>
      </div>
    </nav>
  );
}
