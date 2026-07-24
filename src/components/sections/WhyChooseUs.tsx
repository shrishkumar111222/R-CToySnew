'use client';

export default function WhyChooseUs() {
  const benefits = [
    {
      emoji: "🧸",
      title: "Wide Toy Collection",
      description: "From action figures to board games, we have an extensive collection that caters to every child's imagination."
    },
    {
      emoji: "🎂",
      title: "Toys for Every Age",
      description: "Carefully categorized toys ensuring you find the perfectly safe and engaging toy for toddlers to teens."
    },
    {
      emoji: "🧠",
      title: "Educational & Fun",
      description: "We focus on toys that not only entertain but also aid in cognitive development and learning."
    },
    {
      emoji: "🎁",
      title: "Gift-Friendly Selection",
      description: "Find the perfect gift for birthdays and special occasions with our handpicked recommendations."
    },
    {
      emoji: "📍",
      title: "Convenient Location",
      description: "Located in the heart of Vijayawada, making it easy for you to drop by and pick up smiles."
    },
    {
      emoji: "🤝",
      title: "Friendly Assistance",
      description: "Our knowledgeable staff is always ready to help you find exactly what you're looking for."
    }
  ];

  return (
    <section id="why-choose-us" className="w-full bg-surface-alt py-20 lg:py-28">
      <div className="section-container section-padding">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-outfit font-extrabold text-3xl md:text-4xl lg:text-5xl text-text-primary mb-4">
            Why Choose R C TOYS
          </h2>
          <p className="text-lg text-text-light">
            We are dedicated to bringing the best toys and games to the families of Vijayawada. Here is why our customers love shopping with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-card card-hover border border-border-light flex flex-col items-start text-left"
            >
              <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center text-3xl mb-6">
                {benefit.emoji}
              </div>
              <h3 className="font-outfit font-bold text-xl text-text-primary mb-3">
                {benefit.title}
              </h3>
              <p className="text-text-light leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
