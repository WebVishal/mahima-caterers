export interface WeddingServicePageData {
  slug: string;
  breadcrumbLabel: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  serviceType: string;
  eyebrow: string;
  devanagari: string;
  scriptAccent: string;
  h1: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  sections: {
    heading: string;
    body: string;
    bullets: string[];
  }[];
  highlightsTitle: string;
  highlights: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  relatedLinks: { label: string; href: string; summary: string }[];
}

export const WEDDING_SERVICE_PAGES: Record<string, WeddingServicePageData> = {
  "wedding-planner-jaipur": {
    slug: "/wedding-planner-jaipur",
    breadcrumbLabel: "Wedding Planner Jaipur",
    seoTitle: "Luxury Indian Wedding Planner in Jaipur | Mahima Caterers",
    seoDescription:
      "Partner with Mahima Caterers, an experienced Indian wedding planner in Jaipur since 2000. Complete wedding planning, mandap decor, and royal catering across Rajasthan.",
    keywords: [
      "Indian wedding planner",
      "Luxury wedding planner in Jaipur",
      "Wedding planners in Jaipur",
      "Wedding event management",
      "Royal wedding planner",
    ],
    serviceType: "Indian Wedding Planning and Catering in Jaipur",
    eyebrow: "Wedding Planner in Jaipur",
    devanagari: "जयपुर विवाह योजना",
    scriptAccent: "Serene Choreography from Roka to Vidaai",
    h1: "Luxury Indian Wedding Planner in Jaipur",
    heroSummary:
      "Since 2000, Mahima Caterers has guided families through every auspicious wedding milestone—uniting royal Rajasthani hospitality, bespoke decor, and heirloom cuisine under one trusted roof.",
    heroImage: "/images/hero-couple-varmala.jpg",
    heroImageAlt:
      "Indian bride in crimson lehenga and groom in sherwani during varmala ceremony planned in Jaipur",
    secondaryImage: "/images/about-royal-feast.jpg",
    secondaryImageAlt:
      "Traditional Rajasthani wedding banquet spread with brass serving vessels and saffron sweets",
    sections: [
      {
        heading: "Complete End-to-End Indian Wedding Event Management",
        body: "An Indian wedding brings together dozens of meaningful rituals, multi-generational family expectations, and multi-day hospitality schedules. Our Jaipur planning directors map out every muhurat, guest arrival, ritual setup, and live banquet service so your family can celebrate wholeheartedly without operational stress.",
        bullets: [
          "Lagan patrika & ritual timeline choreography",
          "Transparent budget planning and vendor management",
          "Dedicated pure vegetarian, Jain & multi-cuisine catering",
          "On-site hospitality stewards for elders and outstation guests",
        ],
      },
      {
        heading: "Curated Pre-Wedding, Wedding Day & Reception Execution",
        body: "From intimate Roka and Engagement evenings to vibrant Haldi-Mehndi mornings, high-energy Sangeet nights, and grand palace receptions, every function receives its own visual identity, floral moodboard, and culinary menu.",
        bullets: [
          "Roka, Sagai, Haldi, Mehndi & Sangeet production",
          "Baraat welcome torans, dhol & varmala stage styling",
          "Sacred four-pillar mandaps and bridal phoolon ki chadar",
          "Grand reception stages & thoughtful Vidaai coordination",
        ],
      },
    ],
    highlightsTitle: "What Our Jaipur Wedding Planning Covers",
    highlights: [
      {
        title: "Single-Point Family Concierge",
        detail:
          "One dedicated leadership team overseeing catering, floral architecture, lighting, and ritual readiness.",
      },
      {
        title: "Tasting & Moodboard Walkthroughs",
        detail:
          "Private menu tastings and floral/fabric previews at our Tonk Phatak, Jaipur atelier prior to your wedding.",
      },
      {
        title: "Heritage & Banquet Mastery",
        detail:
          "Over 20 years coordinating across Jaipur havelis, palace lawns, farmhouses, and luxury hotel ballrooms.",
      },
    ],
    faqs: [
      {
        question:
          "Does Mahima Caterers manage both wedding planning and catering in Jaipur?",
        answer:
          "Yes. Unlike planners who outsource food or caterers who skip styling, our integrated Jaipur team handles complete wedding planning, mandap and venue decoration, and authentic multi-cuisine wedding catering.",
      },
      {
        question: "Which areas in Jaipur and Rajasthan do you cover?",
        answer:
          "Our studio is located at Tonk Phatak in Jaipur, and we serve all major wedding venues across Jaipur as well as destination celebrations across Rajasthan.",
      },
    ],
    relatedLinks: [
      {
        label: "Indian Wedding Decoration",
        href: "/wedding-decoration",
        summary: "Stage, entrance torans, chandeliers & floral theme styling.",
      },
      {
        label: "Mandap Decoration",
        href: "/mandap-decoration",
        summary: "Traditional Rajasthani and floral mandap architecture.",
      },
      {
        label: "Destination Weddings",
        href: "/destination-weddings",
        summary: "Palace and fort celebrations across Rajasthan.",
      },
    ],
  },

  "wedding-decoration": {
    slug: "/wedding-decoration",
    breadcrumbLabel: "Wedding Decoration",
    seoTitle: "Indian Wedding Decoration & Stage Styling in Jaipur | Mahima Caterers",
    seoDescription:
      "Bespoke Indian wedding decoration in Jaipur featuring marigold torans, floral backdrops, Mughal reception stages, and warm chandelier lighting.",
    keywords: [
      "Indian wedding decoration",
      "Wedding decorators in Jaipur",
      "Luxury wedding decoration",
      "Wedding stage decoration",
      "Floral wedding decoration",
      "Wedding venue decoration",
    ],
    serviceType: "Indian Wedding Venue and Stage Decoration",
    eyebrow: "Wedding Decorators in Jaipur",
    devanagari: "भव्य विवाह सज्जा",
    scriptAccent: "Marigold, Mogra & Mughal Elegance",
    h1: "Indian Wedding Decoration & Floral Styling",
    heroSummary:
      "Every entrance archway, ceremonial stage, and dining pavilion is crafted with fresh seasonal blooms, brass diyas, hand-draped textiles, and warm architectural lighting.",
    heroImage: "/images/decor-reception-stage.jpg",
    heroImageAlt:
      "Luxury Indian wedding reception stage decoration with antique gold jharokha arches and floral wall",
    secondaryImage: "/images/decor-royal-entrance.jpg",
    secondaryImageAlt:
      "Traditional Indian wedding entrance decoration with marigold torans and flower petal rangoli",
    sections: [
      {
        heading: "Traditional Welcome Entrances, Torans & Stage Artistry",
        body: "First impressions at an Indian wedding begin at the welcome gate. We dress your venue entrance with fragrant mogra and marigold torans, glowing brass urli bowls, fresh flower petal rangolis, and sandstone jharokha frames leading seamlessly into the main celebration.",
        bullets: [
          "Traditional marigold & mogra jasmine entrance torans",
          "Mughal-inspired reception & varmala stage backdrops",
          "Fresh rose, lotus, tuberose & orchid floral walls",
          "Crystal chandeliers, Edison canopies & warm ambient lighting",
        ],
      },
      {
        heading: "Cohesive Styling Across Dining & Lounge Zones",
        body: "Beyond the primary stage, our decorators style your VIP family lounges, buffet canopies, mithai counters, and candlelit guest tables so the entire venue feels harmonious and photogenic from every angle.",
        bullets: [
          "Theme-matched buffet counters and brass chafing presentations",
          "Velvet, brocade & pastel linen table centerpieces",
          "Dedicated couple portrait & family photo backdrops",
          "Custom color stories: Rajwadi Red, Rani Pink, Emerald & Ivory",
        ],
      },
    ],
    highlightsTitle: "Our Signature Decoration Styles",
    highlights: [
      {
        title: "Rajwadi Heritage",
        detail:
          "Deep maroon velvet drapes, antique brass bells, marigold garlands, and sandstone archways.",
      },
      {
        title: "Mughal Floral Garden",
        detail:
          "Scalloped arches, lush red and ivory rose installations, crystal chandeliers, and candlelight.",
      },
      {
        title: "Modern Pastel Luxury",
        detail:
          "Soft blush, peach, ivory, and sage botanical styling for sunlit daytime vows and evening receptions.",
      },
    ],
    faqs: [
      {
        question: "Do you use fresh flowers for wedding decorations?",
        answer:
          "Yes, we prioritize fresh marigold, rose, mogra jasmine, rajnigandha, and seasonal florals sourced for your celebration dates, paired with artisan structural backdrops and brass accents.",
      },
      {
        question: "Can we customize the reception stage color palette?",
        answer:
          "Every stage and venue theme is custom-designed around your wedding outfits, venue architecture, and preferred color palette during our Jaipur design consultation.",
      },
    ],
    relatedLinks: [
      {
        label: "Mandap Decoration",
        href: "/mandap-decoration",
        summary: "Sacred four-pillar mandaps for pheras and varmala.",
      },
      {
        label: "Haldi Decoration",
        href: "/haldi-decoration",
        summary: "Yellow marigold backdrops and brass urli courtyards.",
      },
      {
        label: "Wedding Gallery",
        href: "/gallery",
        summary: "Browse real Indian wedding stage and floral ideas.",
      },
    ],
  },

  "mandap-decoration": {
    slug: "/mandap-decoration",
    breadcrumbLabel: "Mandap Decoration",
    seoTitle: "Royal Wedding Mandap Decoration in Jaipur | Mahima Caterers",
    seoDescription:
      "Handcrafted wedding mandap decoration in Jaipur featuring Rajasthani jharokha mandaps, floating courtyard mandaps, and fresh marigold & rose canopies.",
    keywords: [
      "Wedding mandap decoration",
      "Rajasthani wedding decoration",
      "Royal wedding decoration",
      "Varmala ceremony",
      "Indian wedding mandap",
    ],
    serviceType: "Wedding Mandap Design and Floral Installation",
    eyebrow: "Sacred Mandap Architecture",
    devanagari: "शाही मंडप सज्जा",
    scriptAccent: "Sacred Vows Under Floral Canopies",
    h1: "Royal Wedding Mandap Decoration",
    heroSummary:
      "The mandap is the spiritual heart of every Hindu wedding. We build auspicious four-pillar mandaps framed with carved Rajasthani motifs, cascading roses, marigolds, and sacred havan seating.",
    heroImage: "/images/hero-royal-mandap.jpg",
    heroImageAlt:
      "Royal Rajasthani wedding mandap decorated with red roses, marigold garlands, and brass chandeliers",
    secondaryImage: "/images/gallery-bridal-entry.jpg",
    secondaryImageAlt:
      "Indian bride walking under phoolon ki chadar towards the wedding mandap",
    sections: [
      {
        heading: "Heritage Sandstone, Floral & Courtyard Mandaps",
        body: "Whether your pheras take place under an open twilight sky or inside a palace courtyard, our designers craft mandaps with clear sightlines for every guest, comfortable low or raised seating for elders, and radiant lighting for timeless wedding photography.",
        bullets: [
          "Carved wood & sandstone jharokha-style mandaps",
          "All-floral dome mandaps with mogra, marigold & crimson roses",
          "Sacred havan kund placement & priest-friendly layout",
          "Matching phoolon ki chadar & rose-petal bridal walkway",
        ],
      },
      {
        heading: "Coordinated Varmala & Bridal Entry Styling",
        body: "Before stepping into the mandap, your varmala and bridal entry set the emotional crescendo of the evening. We design coordinated varmala stages, floral chandeliers, and welcome garlands that harmonize effortlessly with your mandap.",
        bullets: [
          "Elevated varmala stages with petal-shower lighting",
          "Handcrafted fresh rose & jasmine varmala garlands",
          "Groom baraat welcome archway & dhol staging",
          "Guest seating arranged in semi-circular ceremonial arcs",
        ],
      },
    ],
    highlightsTitle: "Mandap Craftsmanship Details",
    highlights: [
      {
        title: "Auspicious Proportions",
        detail:
          "Traditional four-pillar symmetry respecting Vedic havan rituals and family seating comfort.",
      },
      {
        title: "Fragrant Fresh Florals",
        detail:
          "Dense hand-woven strands of genda (marigold), mogra, and desi roses installed fresh on the wedding morning.",
      },
      {
        title: "Golden Hour & Night Lighting",
        detail:
          "Brass chandeliers, warm pin-spots, and diyas calibrated so every phera photograph glows naturally.",
      },
    ],
    faqs: [
      {
        question: "Can our mandap be customized for day pheras or twilight pheras?",
        answer:
          "Yes. For morning or afternoon pheras we lean into airy pastel drapes, mogra curtains, and sunlit marigolds; for evening pheras we add brass chandeliers, deeper maroon/crimson tones, and warm diya illumination.",
      },
      {
        question: "Do you include seating for parents, pandit ji, and guests?",
        answer:
          "Every mandap installation includes cushioned gadda or chair seating for the couple, parents, and pandit ji, alongside arranged ceremonial guest seating.",
      },
    ],
    relatedLinks: [
      {
        label: "Wedding Decoration",
        href: "/wedding-decoration",
        summary: "Explore welcome torans, reception stages & venue styling.",
      },
      {
        label: "Haldi Decoration",
        href: "/haldi-decoration",
        summary: "Vibrant yellow floral decor for morning rituals.",
      },
      {
        label: "Book Mandap Consultation",
        href: "/contact",
        summary: "Share your wedding date and venue in Jaipur.",
      },
    ],
  },

  "haldi-decoration": {
    slug: "/haldi-decoration",
    breadcrumbLabel: "Haldi Decoration",
    seoTitle: "Haldi Ceremony Decoration in Jaipur | Marigold & Floral Themes",
    seoDescription:
      "Vibrant Haldi ceremony decoration in Jaipur featuring yellow marigold curtains, brass urli bowls, Rajasthani cushions, and refreshing morning catering.",
    keywords: [
      "Haldi decoration",
      "Haldi ceremony decoration",
      "Marigold wedding decoration",
      "Rajasthani Haldi decor",
    ],
    serviceType: "Haldi Ceremony Decoration and Morning Catering",
    eyebrow: "Haldi Ceremony Decor",
    devanagari: "मंगल हल्दी उत्सव",
    scriptAccent: "Sunlit Marigolds & Sacred Turmeric",
    h1: "Haldi Ceremony Decoration & Marigold Styling",
    heroSummary:
      "Celebrate your Haldi morning in radiant saffron and marigold hues—complete with cascading flower curtains, brass urli baths, floral swings, and festive morning delicacies.",
    heroImage: "/images/service-haldi-celebration.jpg",
    heroImageAlt:
      "Haldi ceremony courtyard in Jaipur decorated with cascading yellow marigold curtains and brass urlis",
    secondaryImage: "/images/decor-royal-entrance.jpg",
    secondaryImageAlt:
      "Traditional marigold toran entrance and floral rangoli welcoming Haldi guests",
    sections: [
      {
        heading: "Vibrant Yellow Marigold Backdrops & Brass Urlis",
        body: "Haldi is one of the most joyful, candid mornings of an Indian wedding. We transform lawns, courtyards, and terraces with dense curtains of golden yellow and saffron marigold, hand-hammered brass urlis filled with rose petals, and photogenic backdrop arches.",
        bullets: [
          "Dense genda phool (marigold) & mogra hanging curtains",
          "Traditional brass urlis, chowkis & decorated turmeric platters",
          "Rajasthani printed cushions, umbrellas & cane seating",
          "Splash-friendly floor coverings & floral petal baskets",
        ],
      },
      {
        heading: "Refreshing Haldi Morning Brunch & Chaat Counters",
        body: "Pair your sunlit Haldi celebration with light, comforting Rajasthani morning hospitality—from masala chai, thandai, and fresh fruit chaat to hot kachoris, jalebi, and live street-food counters.",
        bullets: [
          "Welcome kulhad chai, kesar thandai & seasonal coolers",
          "Live Rajasthani breakfast & chaat counters",
          "Fresh marigold floral jewelry & family seating corners",
          "Smooth turnover if the same venue hosts Mehndi later",
        ],
      },
    ],
    highlightsTitle: "Haldi Decor Highlights",
    highlights: [
      {
        title: "Pure Marigold Craft",
        detail:
          "Layered shades of lemon yellow, mustard, and vibrant orange marigolds paired with white jasmine.",
      },
      {
        title: "Ceremony Ready Setup",
        detail:
          "Sturdy low chowkis, brass platters for haldi-chandan, and petal showers arranged before guests gather.",
      },
      {
        title: "Sunlit Photo Framing",
        detail:
          "Designed to look luminous in natural morning sunlight with Rajasthani umbrellas and drapes.",
      },
    ],
    faqs: [
      {
        question: "Can you combine Haldi decor with morning snacks and drinks?",
        answer:
          "Yes! Our team designs the Haldi courtyard decor alongside curated morning brunch, live chaat, and refreshing beverage counters.",
      },
      {
        question: "Can Haldi take place in a home courtyard, terrace, or hotel lawn?",
        answer:
          "We scale our marigold backdrops, chowkis, and brass urli setups for intimate home terraces as well as grand resort lawns across Jaipur.",
      },
    ],
    relatedLinks: [
      {
        label: "Mehndi Decoration",
        href: "/mehndi-decoration",
        summary: "Colorful rani pink and emerald Mehndi lounge seating.",
      },
      {
        label: "Sangeet Decoration",
        href: "/sangeet-decoration",
        summary: "Evening dance stages and crystal chandelier lighting.",
      },
      {
        label: "Wedding Planner Jaipur",
        href: "/wedding-planner-jaipur",
        summary: "Full multi-day Indian wedding coordination.",
      },
    ],
  },

  "mehndi-decoration": {
    slug: "/mehndi-decoration",
    breadcrumbLabel: "Mehndi Decoration",
    seoTitle: "Mehndi Ceremony Decoration in Jaipur | Colorful Lounge Styling",
    seoDescription:
      "Artisanal Mehndi ceremony decoration in Jaipur with rani-pink, emerald, and marigold drapes, embroidered Rajasthani bolsters, and festive live food stalls.",
    keywords: [
      "Mehndi decoration",
      "Mehndi ceremony decoration",
      "Rajasthani wedding decoration",
      "Bridal Mehndi decor",
    ],
    serviceType: "Mehndi Ceremony Decoration and Lounge Styling",
    eyebrow: "Mehndi Ceremony Decor",
    devanagari: "रंगीन मेहंदी समारोह",
    scriptAccent: "Rani Pink, Emerald & Gota Patti",
    h1: "Mehndi Ceremony Decoration & Festive Lounges",
    heroSummary:
      "Lush color, relaxed Rajasthani diwan seating, hanging floral bells, and lively street-food stalls create an unforgettable daytime Mehndi carnival for family and friends.",
    heroImage: "/images/function-mehndi-decor.jpg",
    heroImageAlt:
      "Outdoor Indian Mehndi lounge with rani pink, emerald green, and marigold drapes and embroidered bolsters",
    secondaryImage: "/images/service-wedding-catering.jpg",
    secondaryImageAlt:
      "Festive Indian catering counter with marigold garlands and traditional delicacies",
    sections: [
      {
        heading: "Colorful Rajasthani Diwans, Canopies & Bridal Jhoola",
        body: "Our Mehndi spaces celebrate Rajasthan's joyful textile heritage—pairing rani pink, emerald green, and marigold canopies with mirror-work bolsters, gota patti tassels, and a signature floral bridal jhoola or seating pavilion.",
        bullets: [
          "Rani pink, emerald & marigold silk tent canopies",
          "Comfortable low diwans, bandhani & gota-patti bolsters",
          "Dedicated ergonomic seating for bridal & guest Mehndi artists",
          "Floral bridal swing (jhoola) & folk bangle bar corner",
        ],
      },
      {
        heading: "Carnival-Style Chaat & Regional Hospitality",
        body: "Keep guests delighted while their henna dries with attentive tray service, refreshing seasonal drinks, live Rajasthani chaat carts, and vibrant dessert displays.",
        bullets: [
          "Roaming hospitality trays for guests getting henna applied",
          "Live chaat, pani-puri & regional snack stations",
          "Shaded garden umbrellas and acoustic folk stage corners",
          "Seamless afternoon-to-sunset lighting transition",
        ],
      },
    ],
    highlightsTitle: "Mehndi Lounge Signatures",
    highlights: [
      {
        title: "Vivid Cultural Palette",
        detail:
          "Balanced combinations of rani pink, emerald green, turmeric yellow, and antique brass accents.",
      },
      {
        title: "Comfort for Hours",
        detail:
          "Thoughtfully spaced seating pods and shaded canopies so guests relax comfortably through henna sessions.",
      },
      {
        title: "Festive Food Pairing",
        detail:
          "Hand-held snacks, chaat carts, and cooling beverages designed for effortless enjoyment.",
      },
    ],
    faqs: [
      {
        question: "Do you provide dedicated seating stations for Mehndi artists?",
        answer:
          "Yes, we arrange well-lit, comfortable seating pods for both the bridal Mehndi pavilion and guest artist stations.",
      },
      {
        question: "Can Mehndi decor match a pastel theme instead of bright rani pink?",
        answer:
          "Certainly—we also design soft sage, peach, blush, and floral garden Mehndi lounges if you prefer a pastel daytime palette.",
      },
    ],
    relatedLinks: [
      {
        label: "Haldi Decoration",
        href: "/haldi-decoration",
        summary: "Morning marigold curtains and brass urli setups.",
      },
      {
        label: "Sangeet Decoration",
        href: "/sangeet-decoration",
        summary: "Mughal stages and dramatic Sangeet lighting.",
      },
      {
        label: "Wedding Gallery",
        href: "/gallery",
        summary: "See real Mehndi and ceremony visuals.",
      },
    ],
  },

  "sangeet-decoration": {
    slug: "/sangeet-decoration",
    breadcrumbLabel: "Sangeet Decoration",
    seoTitle: "Sangeet Night Decoration & Stage Design in Jaipur | Mahima Caterers",
    seoDescription:
      "Grand Sangeet night decoration in Jaipur featuring Mughal-arched dance stages, crystal chandeliers, deep maroon florals, concert lighting, and gourmet dinner service.",
    keywords: [
      "Sangeet decoration",
      "Sangeet night decoration",
      "Wedding stage decoration",
      "Indian wedding Sangeet stage",
    ],
    serviceType: "Sangeet Night Stage Decoration, Lighting and Catering",
    eyebrow: "Sangeet Night Production",
    devanagari: "भव्य संगीत संध्या",
    scriptAccent: "Chandeliers, Music & Royal Stages",
    h1: "Sangeet Night Decoration & Stage Design",
    heroSummary:
      "Set the evening ablaze with Mughal-inspired scalloped stage arches, glowing crystal chandeliers, deep maroon and champagne florals, and a gleaming dance floor built for family performances.",
    heroImage: "/images/function-sangeet-stage.jpg",
    heroImageAlt:
      "Grand Indian Sangeet night stage with Mughal scalloped arches, chandeliers, and illuminated dance floor",
    secondaryImage: "/images/decor-reception-stage.jpg",
    secondaryImageAlt:
      "Candlelit luxury Indian wedding evening stage with crystal chandeliers and floral backdrop",
    sections: [
      {
        heading: "Showstopping Sangeet Stages & Concert Lighting",
        body: "Your Sangeet night calls for theatrical warmth and effortless performance flow. We build wide, multi-layered stages with Mughal or contemporary arches, shimmering fairy-light canopies, synchronized stage lighting, and pristine sound coverage.",
        bullets: [
          "Mughal scalloped arch or modern geometric LED stage backdrops",
          "Crystal chandeliers, warm beam washes & starlit canopy ceilings",
          "Smooth, generous dance floor surrounded by tiered family lounges",
          "Deep maroon, champagne gold & candlelit floral clusters",
        ],
      },
      {
        heading: "Evening Mocktail Bars, Grazing Tables & Shahi Dinner",
        body: "Keep energy high through choreography and DJ sets with live tandoor appetizers, artisanal mocktail lounges, and a lavish late-evening Indian and global dinner spread.",
        bullets: [
          "Live cocktail/mocktail bar & roaming passed appetizers",
          "Artisanal grazing tables & live tandoor stations",
          "Tiered sofa & cocktail-table seating for effortless socializing",
          "Full lighting, sound & hospitality coordination",
        ],
      },
    ],
    highlightsTitle: "Sangeet Night Essentials",
    highlights: [
      {
        title: "Performance-Ready Stage",
        detail:
          "Spacious, slip-resistant dance flooring and clean sightlines from every VIP lounge table.",
      },
      {
        title: "Dramatic Evening Lighting",
        detail:
          "Warm amber chandeliers, uplighting on palace walls, and spotlight cues for couple entries.",
      },
      {
        title: "Late-Night Dining Craft",
        detail:
          "Freshly plated appetizers and warm dinner service timed smoothly around family performances.",
      },
    ],
    faqs: [
      {
        question: "Does Mahima Caterers arrange lighting and sound for Sangeet nights?",
        answer:
          "Yes, our wedding design services include architectural stage lighting, chandelier installations, and coordinated sound setup alongside stage decor and catering.",
      },
      {
        question: "Can Sangeet and Engagement (Sagai) be hosted on the same evening?",
        answer:
          "Very often families combine Sagai and Sangeet into one grand evening—we design a versatile stage and timeline that transitions smoothly from ring ceremony to dance performances.",
      },
    ],
    relatedLinks: [
      {
        label: "Wedding Decoration",
        href: "/wedding-decoration",
        summary: "Explore full stage, entrance & floral theme decor.",
      },
      {
        label: "Destination Weddings",
        href: "/destination-weddings",
        summary: "Host your Sangeet inside a Rajasthan palace courtyard.",
      },
      {
        label: "Request Sangeet Quote",
        href: "/contact",
        summary: "Share your date, guest count, and venue.",
      },
    ],
  },

  "destination-weddings": {
    slug: "/destination-weddings",
    breadcrumbLabel: "Destination Weddings",
    seoTitle:
      "Destination Wedding Planner in Rajasthan & Jaipur | Mahima Caterers",
    seoDescription:
      "Plan a royal palace destination wedding in Rajasthan with Mahima Caterers. Complete wedding planning, mandap decor, and catering in Jaipur, Udaipur, Jodhpur & Pushkar.",
    keywords: [
      "Destination wedding planner in Rajasthan",
      "Destination wedding in Rajasthan",
      "Royal wedding decoration in Rajasthan",
      "Indian wedding planner in Rajasthan",
    ],
    serviceType: "Destination Wedding Planning and Catering in Rajasthan",
    eyebrow: "Royal Rajasthan Weddings",
    devanagari: "राजस्थान डेस्टिनेशन वेडिंग",
    scriptAccent: "Palaces, Forts & Heritage Courtyards",
    h1: "Destination Wedding Planner in Rajasthan",
    heroSummary:
      "From pink-sandstone Jaipur palaces and Pushkar garden resorts to Udaipur and Jodhpur heritage courtyards, we bring 25+ years of royal wedding planning, decor, and catering mastery to your destination celebration.",
    heroImage: "/images/venue-jaipur-palace.jpg",
    heroImageAlt:
      "Jaipur Rajasthan sandstone heritage palace courtyard prepared with diyas and rose petals for a destination wedding",
    secondaryImage: "/images/hero-royal-mandap.jpg",
    secondaryImageAlt:
      "Royal courtyard wedding mandap illuminated by chandeliers and marigold garlands",
    sections: [
      {
        heading: "Heritage Palace & Resort Wedding Choreography",
        body: "Destination weddings in Rajasthan require deep local knowledge of heritage venue guidelines, seasonal weather, guest hospitality logistics, and multi-day culinary variety. Our Jaipur-headquartered team plans every detail with poise.",
        bullets: [
          "Jaipur, Udaipur, Jodhpur, Pushkar & Ranthambore coverage",
          "Coordinated multi-day themes: Haldi, Mehndi, Sangeet & Pheras",
          "Traditional Rajasthani welcome tilak, folk artists & hospitality",
          "Respectful floral & lighting installations tailored to heritage forts",
        ],
      },
      {
        heading: "Three-Day Culinary Journeys Without Repetition",
        body: "When guests stay together for two or three days, every meal matters. Our chefs compose distinct menus across welcome lunches, Haldi brunches, Sangeet galas, royal Rajasthani thalis, and grand reception dinners.",
        bullets: [
          "Dedicated royal Marwari, Jain, North Indian & global kitchens",
          "Midnight wedding phera tea, coffee & snack counters",
          "Curated wedding mithai & welcome room hampers",
          "Experienced brigade traveling with full mobile kitchen rigor",
        ],
      },
    ],
    highlightsTitle: "Why Families Choose Us in Rajasthan",
    highlights: [
      {
        title: "Jaipur Heritage Roots",
        detail:
          "Over two decades serving Rajasthan's finest wedding venues since 2000.",
      },
      {
        title: "Unified Decor & Catering",
        detail:
          "No friction between separate catering and decor vendors across multi-day palace schedules.",
      },
      {
        title: "Atithi Devo Bhava Care",
        detail:
          "Warm, attentive hospitality tailored for families arriving from across India and abroad.",
      },
    ],
    faqs: [
      {
        question:
          "Which Rajasthan cities does Mahima Caterers cover for destination weddings?",
        answer:
          "While our headquarters and studio are in Jaipur, we regularly serve destination weddings across Udaipur, Jodhpur, Pushkar, Ajmer, and nearby heritage properties in Rajasthan.",
      },
      {
        question:
          "Can you plan menus for a 2-to-3 day residential destination wedding?",
        answer:
          "Yes. We design non-repetitive, balanced menus spanning welcome lunches, Haldi-Mehndi brunches, Sangeet dinners, wedding phera refreshments, and farewell breakfasts.",
      },
    ],
    relatedLinks: [
      {
        label: "Wedding Planner Jaipur",
        href: "/wedding-planner-jaipur",
        summary: "Explore our Jaipur full-service planning approach.",
      },
      {
        label: "Mandap Decoration",
        href: "/mandap-decoration",
        summary: "Heritage jharokha and floral courtyard mandaps.",
      },
      {
        label: "Contact Our Planners",
        href: "/contact",
        summary: "Begin planning your Rajasthan destination wedding.",
      },
    ],
  },
};
