// ============================================================================
// R C TOYS — Age Group Data
// ============================================================================
// Age groups used for filtering and the "Shop by Age" section.
// Each age group has a visual color for cards/badges.
// ============================================================================

export interface AgeGroup {
  id: string;
  label: string;
  slug: string;
  minAge: number;
  maxAge: number | null; // null = no upper limit
  description: string;
  image: string;
  color: string; // Tailwind color class for card accent
  icon: string;
}

export const ageGroups: AgeGroup[] = [
  {
    id: "0-2",
    label: "0–2 Years",
    slug: "0-2-years",
    minAge: 0,
    maxAge: 2,
    description: "Safe, soft and sensory toys for babies and toddlers",
    image: "/images/age-groups/0-2.jpg",
    color: "bg-pink-100 text-pink-700",
    icon: "👶",
  },
  {
    id: "3-5",
    label: "3–5 Years",
    slug: "3-5-years",
    minAge: 3,
    maxAge: 5,
    description: "Creative and imaginative play for preschoolers",
    image: "/images/age-groups/3-5.jpg",
    color: "bg-orange-100 text-orange-700",
    icon: "🧒",
  },
  {
    id: "6-8",
    label: "6–8 Years",
    slug: "6-8-years",
    minAge: 6,
    maxAge: 8,
    description: "Building, learning and active play for growing kids",
    image: "/images/age-groups/6-8.jpg",
    color: "bg-blue-100 text-blue-700",
    icon: "🎒",
  },
  {
    id: "9-12",
    label: "9–12 Years",
    slug: "9-12-years",
    minAge: 9,
    maxAge: 12,
    description: "Science, technology and advanced games for tweens",
    image: "/images/age-groups/9-12.jpg",
    color: "bg-green-100 text-green-700",
    icon: "🔬",
  },
  {
    id: "12-plus",
    label: "12+ Years",
    slug: "12-plus-years",
    minAge: 12,
    maxAge: null,
    description: "Complex models, strategy games and collectibles for teens",
    image: "/images/age-groups/12-plus.jpg",
    color: "bg-purple-100 text-purple-700",
    icon: "🎯",
  },
];

export const getAgeGroupBySlug = (slug: string): AgeGroup | undefined =>
  ageGroups.find((ag) => ag.slug === slug);

export const getAgeGroupById = (id: string): AgeGroup | undefined =>
  ageGroups.find((ag) => ag.id === id);

export const getAgeGroupForAge = (age: number): AgeGroup | undefined =>
  ageGroups.find(
    (ag) => age >= ag.minAge && (ag.maxAge === null || age <= ag.maxAge)
  );

export type AgeGroupId = (typeof ageGroups)[number]["id"];
