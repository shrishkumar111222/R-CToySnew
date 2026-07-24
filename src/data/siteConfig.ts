// ============================================================================
// R C TOYS — Central Business Configuration
// ============================================================================
// All business details are configured here. Update this file to change
// phone numbers, addresses, social links, and SEO metadata across the
// entire website.
// ============================================================================

export const siteConfig = {
  // Business Identity
  name: "R C TOYS",
  tagline: "Big Smiles Start with the Right Toy.",
  description:
    "Discover toys, games, learning products and exciting gifts for kids of every age at R C TOYS, Vijayawada.",
  shortDescription:
    "Your favourite toy store in Vijayawada — toys, games, educational products and gifts for kids of every age.",

  // Contact Information
  phone: "+918125551000",
  phoneDisplay: "+91 81255 51000",
  whatsapp: "918125551000", // Without + for WhatsApp API URL
  email: "", // Add email when available

  // Address
  address: {
    line1: "Rathi Complex, Ramgopal St",
    line2: "1 Town, Tarapet",
    city: "Vijayawada",
    state: "Andhra Pradesh",
    pincode: "520001",
    country: "India",
    full: "Rathi Complex, Ramgopal St, 1 Town, Tarapet, Vijayawada, Andhra Pradesh – 520001",
  },

  // Google Information
  google: {
    rating: 4.4,
    reviewCount: 90,
    reviewsUrl: "https://www.google.com/maps/search/R+C+Toys+Vijayawada",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.3!2d80.62!3d16.51!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sR+C+Toys!5e0!3m2!1sen!2sin!4v1700000000000",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=R+C+Toys+Vijayawada",
  },

  // Store Hours (update with actual hours)
  storeHours: {
    enabled: true, // Set to false to hide store hours section
    hours: [
      { day: "Monday – Saturday", time: "10:00 AM – 9:00 PM" },
      { day: "Sunday", time: "10:00 AM – 8:00 PM" },
    ],
    note: "Hours may vary on holidays. Please call to confirm.",
  },

  // Social Media (add actual URLs when available)
  social: {
    instagram: "", // e.g., "https://instagram.com/rctoys_vijayawada"
    facebook: "", // e.g., "https://facebook.com/rctoysvijayawada"
    youtube: "", // e.g., "https://youtube.com/@rctoys"
  },

  // WhatsApp Messages
  whatsappMessages: {
    general: "Hi R C TOYS, I would like help finding a toy.",
    product: (productName: string, productUrl?: string) =>
      `Hi R C TOYS, I'm interested in ${productName}. Could you please share the price and availability?${productUrl ? `\n\n${productUrl}` : ""}`,
    recommendation:
      "Hi R C TOYS, I'm looking for toy recommendations. Can you help me?",
    enquiry: (name: string, phone: string, category: string, message: string) =>
      `Hi R C TOYS, I'd like to make an enquiry.\n\nName: ${name}\nPhone: ${phone}\nInterested in: ${category}\nMessage: ${message}`,
  },

  // SEO Configuration
  seo: {
    title: "R C TOYS | Toy Store in Vijayawada",
    description:
      "Discover toys, games, educational toys, kids' gifts and more at R C TOYS in Vijayawada. Browse our collection and contact us for availability.",
    keywords: [
      "toy shop in Vijayawada",
      "toy store Vijayawada",
      "kids toys Vijayawada",
      "educational toys Vijayawada",
      "RC toys Vijayawada",
      "baby toys Vijayawada",
      "birthday gifts for kids Vijayawada",
      "remote control toys Vijayawada",
      "board games Vijayawada",
      "toys near me Vijayawada",
    ],
    ogImage: "/images/og-image.jpg",
    siteUrl: "https://rctoys.in", // Update with actual domain
  },

  // E-commerce Mode
  ecommerce: {
    enabled: false, // Set to true when online ordering is ready
    cartEnabled: false,
    checkoutEnabled: false,
    wishlistEnabled: false,
  },
} as const;

// Helper to generate WhatsApp URL
export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Helper to generate call URL
export function getCallUrl(): string {
  return `tel:${siteConfig.phone}`;
}

// Helper to generate directions URL
export function getDirectionsUrl(): string {
  return siteConfig.google.mapsDirectionsUrl;
}

export type SiteConfig = typeof siteConfig;
