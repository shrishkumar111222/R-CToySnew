// ============================================================================
// R C TOYS — Category Data
// ============================================================================
// All product categories are defined here. Add, remove or reorder categories
// as needed. Each category needs a unique slug and an image in /public/images/categories/.
// ============================================================================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string; // Emoji or icon identifier
  productCount?: number;
}

export const categories: Category[] = [
  {
    id: "remote-control",
    name: "Remote Control Toys",
    slug: "remote-control",
    description: "RC cars, drones, helicopters and more",
    image: "/images/categories/remote-control.jpg",
    icon: "🎮",
  },
  {
    id: "cars-vehicles",
    name: "Cars & Vehicles",
    slug: "cars-vehicles",
    description: "Die-cast cars, trucks, trains and vehicles",
    image: "/images/categories/cars-vehicles.jpg",
    icon: "🚗",
  },
  {
    id: "dolls",
    name: "Dolls & Doll Houses",
    slug: "dolls",
    description: "Fashion dolls, baby dolls and doll accessories",
    image: "/images/categories/dolls.jpg",
    icon: "🎎",
  },
  {
    id: "educational",
    name: "Educational Toys",
    slug: "educational",
    description: "STEM kits, learning aids and science toys",
    image: "/images/categories/educational.jpg",
    icon: "📚",
  },
  {
    id: "building-blocks",
    name: "Building Blocks",
    slug: "building-blocks",
    description: "LEGO-style blocks, magnetic tiles and construction sets",
    image: "/images/categories/building-blocks.jpg",
    icon: "🧱",
  },
  {
    id: "baby-toys",
    name: "Baby Toys",
    slug: "baby-toys",
    description: "Rattles, soft toys, teethers and early learning toys",
    image: "/images/categories/baby-toys.jpg",
    icon: "🍼",
  },
  {
    id: "outdoor",
    name: "Outdoor Toys",
    slug: "outdoor",
    description: "Bikes, scooters, sports toys and garden play",
    image: "/images/categories/outdoor.jpg",
    icon: "⚽",
  },
  {
    id: "board-games",
    name: "Board Games",
    slug: "board-games",
    description: "Family games, strategy games and classic favourites",
    image: "/images/categories/board-games.jpg",
    icon: "🎲",
  },
  {
    id: "puzzles",
    name: "Puzzles",
    slug: "puzzles",
    description: "Jigsaw puzzles, brain teasers and 3D puzzles",
    image: "/images/categories/puzzles.jpg",
    icon: "🧩",
  },
  {
    id: "action-figures",
    name: "Action Figures",
    slug: "action-figures",
    description: "Superheroes, anime figures and collectibles",
    image: "/images/categories/action-figures.jpg",
    icon: "🦸",
  },
  {
    id: "musical",
    name: "Musical Toys",
    slug: "musical",
    description: "Keyboards, guitars, drums and musical instruments",
    image: "/images/categories/musical.jpg",
    icon: "🎵",
  },
  {
    id: "arts-crafts",
    name: "Arts & Crafts",
    slug: "arts-crafts",
    description: "Drawing kits, painting sets and craft supplies",
    image: "/images/categories/arts-crafts.jpg",
    icon: "🎨",
  },
];

export const getCategoryBySlug = (slug: string): Category | undefined =>
  categories.find((c) => c.slug === slug);

export const getCategoryById = (id: string): Category | undefined =>
  categories.find((c) => c.id === id);

export type CategorySlug = (typeof categories)[number]["slug"];
