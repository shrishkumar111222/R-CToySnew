import { siteConfig, getCallUrl, getDirectionsUrl, getWhatsAppUrl } from "@/data/siteConfig";

export function StoreLocation() {
  return (
    <section id="store" className="py-16 md:py-24 bg-[var(--color-surface-alt)]">
      <div className="section-container section-padding">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Info Column */}
          <div className="space-y-8">
            <div>
              <h2 className="font-outfit font-bold text-3xl md:text-4xl text-[var(--color-text)] mb-4">
                Visit R C TOYS in Vijayawada
              </h2>
              <p className="text-[var(--color-text-light)] text-lg">
                Come explore our massive collection in person. Our friendly staff is ready to help you find exactly what you&apos;re looking for.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[var(--color-primary)]">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text)]">Address</h3>
                  <p className="text-[var(--color-text-light)] mt-1 max-w-sm">
                    {siteConfig.address.full}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[var(--color-primary)]">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text)]">Store Hours</h3>
                  <div className="text-[var(--color-text-light)] mt-1 space-y-1">
                    {siteConfig.storeHours.hours.map((hour, idx) => (
                      <p key={idx}>
                        <span className="font-medium">{hour.day}:</span> {hour.time}
                      </p>
                    ))}
                    <p className="text-sm italic opacity-80">{siteConfig.storeHours.note}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[var(--color-primary)]">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.18-7.076-7.076l1.293-.97c.362-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text)]">Contact</h3>
                  <p className="text-[var(--color-text-light)] mt-1">
                    {siteConfig.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-medium hover:bg-[var(--color-primary-dark)] transition-colors shadow-sm inline-flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                  <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
                </svg>
                Get Directions
              </a>
              <a
                href={getCallUrl()}
                className="px-6 py-3 rounded-full bg-white text-[var(--color-text)] border border-[var(--color-border)] font-medium hover:bg-[var(--color-surface)] transition-colors shadow-sm inline-flex items-center gap-2"
              >
                Call Now
              </a>
              <a
                href={getWhatsAppUrl(siteConfig.whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#25D366] text-white font-medium hover:bg-[#1EBE57] transition-colors shadow-sm inline-flex items-center gap-2"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Map Column */}
          <div className="h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden shadow-card border border-[var(--color-border-light)] relative">
            <iframe
              src={siteConfig.google.mapsEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
