import Hero from "@/components/sections/Hero";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { AgeSelector } from "@/components/sections/AgeSelector";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import PromoBanner from "@/components/sections/PromoBanner";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Reviews from "@/components/sections/Reviews";
import { StoreLocation } from "@/components/sections/StoreLocation";
import { ContactForm } from "@/components/sections/ContactForm";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Shop by Category */}
      <ScrollReveal>
        <CategoryGrid />
      </ScrollReveal>

      {/* Shop by Age */}
      <ScrollReveal>
        <AgeSelector />
      </ScrollReveal>

      {/* Featured Products */}
      <ScrollReveal>
        <FeaturedProducts />
      </ScrollReveal>

      {/* Promotional Banner */}
      <PromoBanner />

      {/* Why Choose Us */}
      <ScrollReveal>
        <WhyChooseUs />
      </ScrollReveal>

      {/* Customer Reviews */}
      <ScrollReveal>
        <Reviews />
      </ScrollReveal>

      {/* Store Location */}
      <ScrollReveal>
        <StoreLocation />
      </ScrollReveal>

      {/* Contact Form */}
      <ScrollReveal>
        <ContactForm />
      </ScrollReveal>
    </>
  );
}
