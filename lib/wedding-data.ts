export const HOMEPAGE_FAQS = [
  {
    question:
      "How early should we book Mahima Caterers for our wedding dates?",
    answer:
      "For peak Indian wedding months (November to March and auspicious saaya dates), we recommend reserving 4 to 8 months in advance so we can lock in your preferred chefs, floral teams, and venue dates. We also accommodate intimate functions on shorter notice based on availability.",
  },
  {
    question:
      "Do you handle both wedding catering and complete mandap & venue decoration?",
    answer:
      "Yes. We offer seamless combined planning covering multi-cuisine catering, live food counters, traditional welcome torans, Haldi-Mehndi-Sangeet themes, mandap and stage decoration, lighting, and complete guest hospitality under one cohesive team.",
  },
  {
    question:
      "Can you prepare pure vegetarian, Jain, Marwari, and global fusion menus?",
    answer:
      "Absolutely. We operate dedicated pure-vegetarian and strict Jain kitchens (no onion/garlic) alongside royal Rajasthani, North Indian, South Indian, Mughlai, Continental, and Pan-Asian live counters tailored to your family traditions.",
  },
  {
    question:
      "Do you organize destination weddings at heritage palaces outside Jaipur?",
    answer:
      "Yes. While our studio and main kitchen are in Jaipur, our destination wedding team regularly orchestrates celebrations at heritage palaces, forts, and luxury resorts across Udaipur, Jodhpur, Pushkar, Ranthambore, and nearby cities.",
  },
  {
    question:
      "How do menu tasting sessions and decor moodboards work?",
    answer:
      "Once you share your event dates and guest count, we schedule a consultation at our Jaipur atelier to review floral swatches, mandap concepts, and lighting plans, followed by a curated culinary tasting with our head chefs.",
  },
];

export interface GalleryPhotoItem {
  id: string;
  title: string;
  subtitle: string;
  category: "wedding" | "rituals" | "decor" | "food";
  categoryLabel: string;
  image: string;
  alt: string;
}

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: "bridal-chadar",
    title: "Phoolon Ki Chadar Bridal Entry",
    subtitle: "Crimson & antique-gold lehenga under fresh jasmine canopy",
    category: "wedding",
    categoryLabel: "Weddings",
    image: "/images/gallery-bridal-entry.jpg",
    alt: "Indian bride in red and gold lehenga walking beneath phoolon ki chadar jasmine canopy",
  },
  {
    id: "varmala-moment",
    title: "Royal Varmala Exchange",
    subtitle: "Fresh marigold & rose garlands beneath courtyard fairy lights",
    category: "wedding",
    categoryLabel: "Weddings",
    image: "/images/hero-couple-varmala.jpg",
    alt: "Indian bride and groom exchanging marigold and rose varmala garlands in Jaipur",
  },
  {
    id: "courtyard-mandap",
    title: "Sandstone Palace Mandap",
    subtitle: "Carved jharokha arches & glowing brass chandeliers at twilight",
    category: "wedding",
    categoryLabel: "Weddings",
    image: "/images/hero-royal-mandap.jpg",
    alt: "Rajasthani heritage sandstone courtyard wedding mandap with marigolds and brass chandeliers",
  },
  {
    id: "haldi-courtyard",
    title: "Sunlit Marigold Haldi Utsav",
    subtitle: "Cascading yellow marigold curtains & brass urli petal bowls",
    category: "rituals",
    categoryLabel: "Haldi & Mehndi",
    image: "/images/service-haldi-celebration.jpg",
    alt: "Traditional Haldi ceremony courtyard decorated with yellow marigold curtains and brass urlis",
  },
  {
    id: "mehndi-lounge",
    title: "Rani-Pink & Emerald Mehndi Lounge",
    subtitle: "Colorful Rajasthani bolsters, diwan seating & floral bells",
    category: "rituals",
    categoryLabel: "Haldi & Mehndi",
    image: "/images/function-mehndi-decor.jpg",
    alt: "Colorful Indian Mehndi ceremony lounge with rani pink, emerald, and marigold drapes",
  },
  {
    id: "entrance-toran",
    title: "Grand Baraat Welcome Toran",
    subtitle: "Mogra jasmine & marigold gate with diyas and petal rangoli",
    category: "decor",
    categoryLabel: "Stages & Decor",
    image: "/images/decor-royal-entrance.jpg",
    alt: "Traditional Indian wedding entrance gate with marigold toran, diyas, and floral rangoli",
  },
  {
    id: "sangeet-night",
    title: "Mughal-Arched Sangeet Stage",
    subtitle: "Deep maroon florals, spotlights & open-air palace dance floor",
    category: "decor",
    categoryLabel: "Stages & Decor",
    image: "/images/function-sangeet-stage.jpg",
    alt: "Grand Indian Sangeet night stage with Mughal arches and crystal chandeliers",
  },
  {
    id: "reception-jharokha",
    title: "Mughal Reception Stage",
    subtitle: "Antique gold jharokha backdrop & lush blush-crimson floral wall",
    category: "decor",
    categoryLabel: "Stages & Decor",
    image: "/images/decor-reception-stage.jpg",
    alt: "Luxury Indian wedding reception stage with jharokha backdrop and rose floral wall",
  },
  {
    id: "shahi-catering",
    title: "Shahi Daawat Live Counter",
    subtitle: "Hammered brass lagan pots, silver platters & master chefs",
    category: "food",
    categoryLabel: "Shahi Catering",
    image: "/images/service-wedding-catering.jpg",
    alt: "Royal Indian wedding catering counter with brass lagan pots and marigold garlands",
  },
];
