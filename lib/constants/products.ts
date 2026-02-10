import type { Product } from "@/lib/types";

export const featuredProducts: Product[] = [
  {
    id: "playhouse-dreamy-tent",
    name: "Dreamy Playhouse Tent",
    description: "Soft cotton playhouse with twinkle lights and a cozy mat.",
    ageRange: "2-6 years",
    price: 2890,
    imageUrl:
      "https://images.pexels.com/photos/3933021/pexels-photo-3933021.jpeg",
    images: [
      "https://images.pexels.com/photos/3933021/pexels-photo-3933021.jpeg",
      "https://images.pexels.com/photos/32432130/pexels-photo-32432130.jpeg",
    ],
    tags: ["Playhouse", "Indoor"],
    categorySlug: "playhouses",
    colors: ["pink", "yellow", "blue"],
    discountPercent: 15,
    badge: "Best Seller",
  },
  {
    id: "wooden-blocks",
    name: "Color Splash Blocks",
    description: "Safe wooden blocks to build castles and stories.",
    ageRange: "1-4 years",
    price: 1290,
    imageUrl:
      "https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg",
    images: [
      "https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg",
      "https://images.pexels.com/photos/3933021/pexels-photo-3933021.jpeg",
    ],
    tags: ["Educational", "STEM"],
    categorySlug: "educational",
    colors: ["orange", "blue", "green"],
  },
  {
    id: "soft-plush-bundle",
    name: "Snuggle Plush Bundle",
    description: "Huggable friends with soft pastel textures.",
    ageRange: "0-3 years",
    price: 1590,
    imageUrl:
      "https://images.pexels.com/photos/3932937/pexels-photo-3932937.jpeg",
    images: [
      "https://images.pexels.com/photos/3932937/pexels-photo-3932937.jpeg",
      "https://images.pexels.com/photos/3933021/pexels-photo-3933021.jpeg",
    ],
    tags: ["Baby", "Gift"],
    categorySlug: "baby",
    colors: ["pink", "purple"],
    badge: "New",
  },
  {
    id: "creative-art-kit",
    name: "Creative Art Kit",
    description: "Bright crayons, paper rolls, and sticker surprises.",
    ageRange: "3-8 years",
    price: 990,
    imageUrl:
      "https://images.pexels.com/photos/1153895/pexels-photo-1153895.jpeg",
    images: [
      "https://images.pexels.com/photos/1153895/pexels-photo-1153895.jpeg",
      "https://images.pexels.com/photos/159579/crayons-coloring-book-coloring-book-159579.jpeg",
    ],
    tags: ["Art", "Craft"],
    categorySlug: "arts-crafts",
    colors: ["yellow", "red", "green", "blue"],
  },
  {
    id: "balance-bike",
    name: "Tiny Balance Bike",
    description: "Lightweight bike to build confidence outdoors.",
    ageRange: "2-5 years",
    price: 4590,
    imageUrl:
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg",
    images: [
      "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg",
      "https://images.pexels.com/photos/386025/pexels-photo-386025.jpeg",
    ],
    tags: ["Outdoor", "Active"],
    categorySlug: "outdoor",
    colors: ["orange", "blue", "green"],
    discountPercent: 10,
  },
  {
    id: "learning-puzzle",
    name: "Peekaboo Puzzle Set",
    description: "Chunky pieces designed for little hands.",
    ageRange: "1-3 years",
    price: 790,
    imageUrl:
      "https://images.pexels.com/photos/3662668/pexels-photo-3662668.jpeg",
    images: [
      "https://images.pexels.com/photos/3662668/pexels-photo-3662668.jpeg",
      "https://images.pexels.com/photos/3662667/pexels-photo-3662667.jpeg",
    ],
    tags: ["Puzzle", "Learning"],
    categorySlug: "educational",
    colors: ["yellow", "blue", "red"],
  },
];
