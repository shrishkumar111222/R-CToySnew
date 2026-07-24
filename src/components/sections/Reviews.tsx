'use client';

import { siteConfig } from '@/data/siteConfig';

export default function Reviews() {
  const reviews = [
    {
      name: "Ramesh Kumar",
      date: "2 weeks ago",
      rating: 5,
      text: "Placeholder Review — Not an actual customer quote. Great selection of toys and very helpful staff. Will definitely visit again for my son's birthday!"
    },
    {
      name: "Sneha Reddy",
      date: "1 month ago",
      rating: 5,
      text: "Placeholder Review — Not an actual customer quote. The educational toy section is fantastic. Found exactly what I was looking for. Highly recommended in Vijayawada."
    },
    {
      name: "Prakash V.",
      date: "3 months ago",
      rating: 4,
      text: "Placeholder Review — Not an actual customer quote. Good variety of RC cars and drones. Prices are reasonable and the location is very convenient."
    }
  ];

  return (
    <section id="reviews" className="w-full bg-white py-20 lg:py-28">
      <div className="section-container section-padding">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="font-outfit font-extrabold text-3xl md:text-4xl lg:text-5xl text-text-primary mb-4">
              Loved by Families in Vijayawada
            </h2>
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1 text-warning text-xl">
                <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span className="opacity-50">⭐</span>
              </div>
              <span className="font-bold text-lg text-text-primary">{siteConfig.google.rating}/5</span>
              <span className="text-text-light">Based on {siteConfig.google.reviewCount}+ Google reviews</span>
            </div>
          </div>
          
          <a 
            href={siteConfig.google.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white border-2 border-text-primary text-text-primary hover:bg-text-primary hover:text-white rounded-lg font-bold transition-colors whitespace-nowrap text-center"
          >
            READ GOOGLE REVIEWS
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className="bg-surface-alt p-8 rounded-2xl border border-border-light flex flex-col h-full card-hover"
            >
              <div className="flex text-warning text-sm mb-4 gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={i < review.rating ? "opacity-100" : "opacity-30"}>
                    ⭐
                  </span>
                ))}
              </div>
              <p className="text-text-primary italic mb-6 flex-grow leading-relaxed">
                {`"${review.text}"`}
              </p>
              <div className="mt-auto">
                <div className="font-bold text-text-primary">{review.name}</div>
                <div className="text-sm text-text-lighter">{review.date}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
