import Link from "next/link";
import { categories } from "@/data/categories";

const bgColors = [
  "bg-orange-50",
  "bg-blue-50",
  "bg-pink-50",
  "bg-green-50",
  "bg-purple-50",
  "bg-yellow-50",
];

export function CategoryGrid() {
  return (
    <section id="categories" className="py-16 md:py-24 bg-white">
      <div className="section-container section-padding">
        <div className="text-center mb-12">
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-[var(--color-text)]">
            Shop by Category
          </h2>
          <p className="mt-4 text-[var(--color-text-light)] max-w-2xl mx-auto">
            Explore our wide range of toys, games, and gifts tailored for every child&apos;s imagination.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.slice(0, 12).map((category, index) => {
            const bgColor = bgColors[index % bgColors.length];
            return (
              <Link
                key={category.id}
                href={`/shop?category=${category.slug}`}
                className="group card-hover flex flex-col items-center p-6 rounded-2xl border border-[var(--color-border-light)] hover:border-transparent bg-white shadow-sm"
              >
                <div
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-4xl mb-4 transition-transform group-hover:scale-110 ${bgColor}`}
                >
                  {category.icon}
                </div>
                <h3 className="font-outfit font-semibold text-center text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                  {category.name}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
