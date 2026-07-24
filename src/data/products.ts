// ============================================================================
// R C TOYS — Product Data
// ============================================================================
// Sample product data for the catalog. Replace with real products from a CMS
// or database. All prices are in INR (₹).
//
// NOTE: These are SAMPLE/PLACEHOLDER products. Actual prices, availability,
// and product details should be provided by the store administrator.
// ============================================================================

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string; // matches category slug
  ageGroup: string; // matches age group id
  price: number | null; // null = "Contact for Price"
  originalPrice?: number;
  discount?: number; // percentage
  brand?: string;
  description: string;
  images: string[];
  availability: "in-stock" | "limited" | "contact-store";
  tags: string[];
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isFavorite?: boolean;
}

export const products: Product[] = [
  // ── Remote Control Toys ──────────────────────────────────────────────
  {
    id: "rc-001",
    name: "High-Speed RC Racing Car",
    slug: "high-speed-rc-racing-car",
    category: "remote-control",
    ageGroup: "6-8",
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    brand: "Sample Brand",
    description:
      "Fast and durable remote control racing car with rechargeable battery, LED lights and 2.4GHz controller for interference-free play.",
    images: ["/images/products/rc-car-1.jpg"],
    availability: "in-stock",
    tags: ["remote control", "racing", "cars", "outdoor"],
    isBestSeller: true,
    isTrending: true,
  },
  {
    id: "rc-002",
    name: "RC Helicopter with Gyro",
    slug: "rc-helicopter-gyro",
    category: "remote-control",
    ageGroup: "9-12",
    price: 2499,
    brand: "Sample Brand",
    description:
      "Stable flying RC helicopter with built-in gyroscope, LED navigation lights and durable alloy frame.",
    images: ["/images/products/rc-helicopter.jpg"],
    availability: "in-stock",
    tags: ["remote control", "helicopter", "flying"],
    isNewArrival: true,
  },
  {
    id: "rc-003",
    name: "Off-Road RC Monster Truck",
    slug: "off-road-rc-monster-truck",
    category: "remote-control",
    ageGroup: "9-12",
    price: 2999,
    originalPrice: 3499,
    discount: 14,
    brand: "Sample Brand",
    description:
      "Powerful off-road monster truck with large rubber tyres, suspension system and waterproof design.",
    images: ["/images/products/rc-truck.jpg"],
    availability: "in-stock",
    tags: ["remote control", "truck", "off-road", "outdoor"],
    isFavorite: true,
  },

  // ── Cars & Vehicles ──────────────────────────────────────────────────
  {
    id: "cv-001",
    name: "Die-Cast Car Collection (Set of 6)",
    slug: "die-cast-car-collection-6",
    category: "cars-vehicles",
    ageGroup: "3-5",
    price: 699,
    brand: "Sample Brand",
    description:
      "Set of 6 detailed die-cast metal cars in bright colours. Pull-back action and opening doors.",
    images: ["/images/products/diecast-cars.jpg"],
    availability: "in-stock",
    tags: ["die-cast", "cars", "collection", "metal"],
    isBestSeller: true,
  },
  {
    id: "cv-002",
    name: "Construction Vehicle Set",
    slug: "construction-vehicle-set",
    category: "cars-vehicles",
    ageGroup: "3-5",
    price: 899,
    brand: "Sample Brand",
    description:
      "Set of construction vehicles including excavator, bulldozer, cement mixer and dump truck.",
    images: ["/images/products/construction-set.jpg"],
    availability: "in-stock",
    tags: ["construction", "vehicles", "trucks"],
    isNewArrival: true,
  },

  // ── Dolls & Doll Houses ──────────────────────────────────────────────
  {
    id: "dl-001",
    name: "Fashion Doll with Accessories",
    slug: "fashion-doll-accessories",
    category: "dolls",
    ageGroup: "3-5",
    price: 999,
    originalPrice: 1299,
    discount: 23,
    brand: "Sample Brand",
    description:
      "Beautiful fashion doll with multiple outfit changes, shoes and fashion accessories.",
    images: ["/images/products/fashion-doll.jpg"],
    availability: "in-stock",
    tags: ["doll", "fashion", "accessories", "girls"],
    isBestSeller: true,
    isFavorite: true,
  },
  {
    id: "dl-002",
    name: "Wooden Doll House with Furniture",
    slug: "wooden-doll-house-furniture",
    category: "dolls",
    ageGroup: "3-5",
    price: 3499,
    brand: "Sample Brand",
    description:
      "Three-storey wooden doll house with miniature furniture, dolls and detailed room decorations.",
    images: ["/images/products/doll-house.jpg"],
    availability: "limited",
    tags: ["doll house", "wooden", "furniture", "pretend play"],
    isTrending: true,
  },

  // ── Educational Toys ─────────────────────────────────────────────────
  {
    id: "ed-001",
    name: "STEM Science Kit",
    slug: "stem-science-kit",
    category: "educational",
    ageGroup: "9-12",
    price: 1799,
    brand: "Sample Brand",
    description:
      "Exciting science experiment kit with 30+ experiments covering chemistry, physics and biology basics.",
    images: ["/images/products/science-kit.jpg"],
    availability: "in-stock",
    tags: ["STEM", "science", "experiments", "educational"],
    isNewArrival: true,
    isTrending: true,
  },
  {
    id: "ed-002",
    name: "Alphabet & Number Learning Board",
    slug: "alphabet-number-learning-board",
    category: "educational",
    ageGroup: "0-2",
    price: 599,
    brand: "Sample Brand",
    description:
      "Colourful wooden learning board with removable alphabet letters and numbers for early learning.",
    images: ["/images/products/learning-board.jpg"],
    availability: "in-stock",
    tags: ["alphabet", "numbers", "learning", "wooden", "baby"],
    isFavorite: true,
  },
  {
    id: "ed-003",
    name: "Kids Coding Robot",
    slug: "kids-coding-robot",
    category: "educational",
    ageGroup: "6-8",
    price: 2499,
    originalPrice: 2999,
    discount: 17,
    brand: "Sample Brand",
    description:
      "Interactive coding robot that teaches programming basics through fun challenges and games.",
    images: ["/images/products/coding-robot.jpg"],
    availability: "in-stock",
    tags: ["coding", "robot", "STEM", "programming"],
    isNewArrival: true,
  },

  // ── Building Blocks ──────────────────────────────────────────────────
  {
    id: "bb-001",
    name: "Creative Building Blocks (500 pcs)",
    slug: "creative-building-blocks-500",
    category: "building-blocks",
    ageGroup: "3-5",
    price: 1299,
    brand: "Sample Brand",
    description:
      "Large set of 500 colourful interlocking building blocks for unlimited creative construction.",
    images: ["/images/products/building-blocks.jpg"],
    availability: "in-stock",
    tags: ["blocks", "building", "creative", "construction"],
    isBestSeller: true,
    isFavorite: true,
  },
  {
    id: "bb-002",
    name: "Magnetic Building Tiles (64 pcs)",
    slug: "magnetic-building-tiles-64",
    category: "building-blocks",
    ageGroup: "3-5",
    price: 1999,
    brand: "Sample Brand",
    description:
      "Translucent magnetic tiles in geometric shapes for building 3D structures. Develops spatial thinking.",
    images: ["/images/products/magnetic-tiles.jpg"],
    availability: "in-stock",
    tags: ["magnetic", "tiles", "building", "STEM"],
    isTrending: true,
  },

  // ── Baby Toys ────────────────────────────────────────────────────────
  {
    id: "bt-001",
    name: "Soft Stacking Rings",
    slug: "soft-stacking-rings",
    category: "baby-toys",
    ageGroup: "0-2",
    price: 399,
    brand: "Sample Brand",
    description:
      "Soft, safe stacking rings in rainbow colours. BPA-free material ideal for teething babies.",
    images: ["/images/products/stacking-rings.jpg"],
    availability: "in-stock",
    tags: ["baby", "stacking", "soft", "teething"],
    isBestSeller: true,
  },
  {
    id: "bt-002",
    name: "Musical Activity Walker",
    slug: "musical-activity-walker",
    category: "baby-toys",
    ageGroup: "0-2",
    price: 1999,
    originalPrice: 2499,
    discount: 20,
    brand: "Sample Brand",
    description:
      "Interactive baby walker with musical buttons, lights and activity panel to encourage first steps.",
    images: ["/images/products/baby-walker.jpg"],
    availability: "in-stock",
    tags: ["baby", "walker", "musical", "activity"],
    isNewArrival: true,
    isFavorite: true,
  },

  // ── Outdoor Toys ─────────────────────────────────────────────────────
  {
    id: "ot-001",
    name: "Kids Cricket Set",
    slug: "kids-cricket-set",
    category: "outdoor",
    ageGroup: "6-8",
    price: 799,
    brand: "Sample Brand",
    description:
      "Complete cricket set with bat, ball, stumps and carry bag. Perfect size for kids aged 6–10.",
    images: ["/images/products/cricket-set.jpg"],
    availability: "in-stock",
    tags: ["cricket", "sports", "outdoor", "active play"],
    isBestSeller: true,
  },
  {
    id: "ot-002",
    name: "Garden Water Play Set",
    slug: "garden-water-play-set",
    category: "outdoor",
    ageGroup: "3-5",
    price: 1299,
    brand: "Sample Brand",
    description:
      "Fun outdoor water play set with sprinkler, water guns and splash pad for hot summer days.",
    images: ["/images/products/water-play.jpg"],
    availability: "contact-store",
    tags: ["water", "outdoor", "summer", "garden"],
    isTrending: true,
  },

  // ── Board Games ──────────────────────────────────────────────────────
  {
    id: "bg-001",
    name: "Family Strategy Board Game",
    slug: "family-strategy-board-game",
    category: "board-games",
    ageGroup: "9-12",
    price: 899,
    brand: "Sample Brand",
    description:
      "Engaging strategy board game for the whole family. 2–6 players, ages 8 and above.",
    images: ["/images/products/board-game.jpg"],
    availability: "in-stock",
    tags: ["board game", "strategy", "family", "multiplayer"],
    isBestSeller: true,
    isFavorite: true,
  },
  {
    id: "bg-002",
    name: "Classic Ludo & Snakes and Ladders",
    slug: "classic-ludo-snakes-ladders",
    category: "board-games",
    ageGroup: "3-5",
    price: 349,
    brand: "Sample Brand",
    description:
      "Two classic board games in one box — Ludo and Snakes & Ladders with wooden tokens.",
    images: ["/images/products/ludo-snakes.jpg"],
    availability: "in-stock",
    tags: ["ludo", "snakes and ladders", "classic", "family"],
  },

  // ── Puzzles ──────────────────────────────────────────────────────────
  {
    id: "pz-001",
    name: "World Map Jigsaw Puzzle (100 pcs)",
    slug: "world-map-jigsaw-100",
    category: "puzzles",
    ageGroup: "6-8",
    price: 499,
    brand: "Sample Brand",
    description:
      "Educational world map jigsaw puzzle with country names, capitals and landmarks. 100 pieces.",
    images: ["/images/products/world-puzzle.jpg"],
    availability: "in-stock",
    tags: ["puzzle", "jigsaw", "world map", "educational"],
    isFavorite: true,
  },
  {
    id: "pz-002",
    name: "3D Crystal Puzzle",
    slug: "3d-crystal-puzzle",
    category: "puzzles",
    ageGroup: "12-plus",
    price: 699,
    brand: "Sample Brand",
    description:
      "Beautiful 3D crystal puzzle that builds into a stunning display piece. Multiple designs available.",
    images: ["/images/products/crystal-puzzle.jpg"],
    availability: "in-stock",
    tags: ["puzzle", "3D", "crystal", "display"],
    isNewArrival: true,
  },

  // ── Action Figures ───────────────────────────────────────────────────
  {
    id: "af-001",
    name: "Superhero Action Figure (30cm)",
    slug: "superhero-action-figure-30cm",
    category: "action-figures",
    ageGroup: "6-8",
    price: 1199,
    originalPrice: 1499,
    discount: 20,
    brand: "Sample Brand",
    description:
      "Highly detailed 30cm superhero action figure with multiple points of articulation and accessories.",
    images: ["/images/products/action-figure.jpg"],
    availability: "in-stock",
    tags: ["action figure", "superhero", "collectible"],
    isBestSeller: true,
    isTrending: true,
  },
  {
    id: "af-002",
    name: "Dinosaur Figure Collection",
    slug: "dinosaur-figure-collection",
    category: "action-figures",
    ageGroup: "3-5",
    price: 799,
    brand: "Sample Brand",
    description:
      "Set of 12 realistic dinosaur figures in various sizes. Made from safe, durable plastic.",
    images: ["/images/products/dinosaur-set.jpg"],
    availability: "in-stock",
    tags: ["dinosaur", "figures", "collection", "animals"],
    isFavorite: true,
  },

  // ── Musical Toys ─────────────────────────────────────────────────────
  {
    id: "mt-001",
    name: "Kids Electronic Keyboard",
    slug: "kids-electronic-keyboard",
    category: "musical",
    ageGroup: "6-8",
    price: 1499,
    brand: "Sample Brand",
    description:
      "37-key electronic keyboard with recording, playback, demo songs and multiple instrument sounds.",
    images: ["/images/products/keyboard.jpg"],
    availability: "in-stock",
    tags: ["keyboard", "piano", "musical", "electronic"],
    isNewArrival: true,
  },
  {
    id: "mt-002",
    name: "Baby Xylophone",
    slug: "baby-xylophone",
    category: "musical",
    ageGroup: "0-2",
    price: 449,
    brand: "Sample Brand",
    description:
      "Colourful wooden xylophone with 8 notes and two mallets. Develops rhythm and motor skills.",
    images: ["/images/products/xylophone.jpg"],
    availability: "in-stock",
    tags: ["xylophone", "baby", "musical", "wooden"],
    isBestSeller: true,
  },

  // ── Arts & Crafts ────────────────────────────────────────────────────
  {
    id: "ac-001",
    name: "Complete Art Kit (150 pcs)",
    slug: "complete-art-kit-150",
    category: "arts-crafts",
    ageGroup: "6-8",
    price: 999,
    originalPrice: 1299,
    discount: 23,
    brand: "Sample Brand",
    description:
      "Professional art kit with crayons, colour pencils, markers, watercolours and pastels in a carry case.",
    images: ["/images/products/art-kit.jpg"],
    availability: "in-stock",
    tags: ["art", "drawing", "painting", "craft"],
    isBestSeller: true,
    isFavorite: true,
  },
  {
    id: "ac-002",
    name: "DIY Craft Activity Box",
    slug: "diy-craft-activity-box",
    category: "arts-crafts",
    ageGroup: "6-8",
    price: 799,
    brand: "Sample Brand",
    description:
      "Monthly craft activity box with materials and instructions for 5 creative projects.",
    images: ["/images/products/craft-box.jpg"],
    availability: "contact-store",
    tags: ["craft", "DIY", "activity", "creative"],
    isNewArrival: true,
    isTrending: true,
  },
];

// ── Helper Functions ─────────────────────────────────────────────────────

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getProductsByCategory = (categorySlug: string): Product[] =>
  products.filter((p) => p.category === categorySlug);

export const getProductsByAgeGroup = (ageGroupId: string): Product[] =>
  products.filter((p) => p.ageGroup === ageGroupId);

export const getBestSellers = (): Product[] =>
  products.filter((p) => p.isBestSeller);

export const getNewArrivals = (): Product[] =>
  products.filter((p) => p.isNewArrival);

export const getTrendingProducts = (): Product[] =>
  products.filter((p) => p.isTrending);

export const getFavoriteProducts = (): Product[] =>
  products.filter((p) => p.isFavorite);

export const getAllBrands = (): string[] => [
  ...new Set(products.map((p) => p.brand).filter(Boolean) as string[]),
];

export const getPriceRange = (): { min: number; max: number } => {
  const prices = products
    .map((p) => p.price)
    .filter((p): p is number => p !== null);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
};
