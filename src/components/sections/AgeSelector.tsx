import Link from "next/link";
import { ageGroups } from "@/data/ageGroups";

export function AgeSelector() {
  return (
    <section id="age-groups" className="py-16 md:py-24 bg-[var(--color-surface-alt)]">
      <div className="section-container section-padding">
        <div className="text-center mb-12">
          <h2 className="font-outfit font-bold text-3xl md:text-4xl text-[var(--color-text)]">
            Find the Perfect Toy for Every Age
          </h2>
          <p className="mt-4 text-[var(--color-text-light)] max-w-2xl mx-auto">
            Because a 2-year-old and a 12-year-old have very different ideas of fun!
          </p>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 pb-4 no-scrollbar">
          {ageGroups.map((ageGroup) => (
            <Link
              key={ageGroup.id}
              href={`/shop?age=${ageGroup.slug}`}
              className={`snap-center shrink-0 w-64 md:w-auto card-hover flex flex-col p-6 rounded-2xl ${ageGroup.color.split(" ")[0]} border border-transparent hover:border-black/5 relative overflow-hidden`}
            >
              <div className="text-4xl mb-3">{ageGroup.icon}</div>
              <h3 className={`font-outfit font-bold text-xl mb-2 ${ageGroup.color.split(" ")[1]}`}>
                {ageGroup.label}
              </h3>
              <p className="text-sm opacity-90 text-[var(--color-text-light)]">
                {ageGroup.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
