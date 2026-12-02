import { Plant, Category, Service, BlogPost, Testimonial } from '../types/nursery';

export const categoriesData: Category[] = [
  {
    id: 'flowering',
    name: 'Flowering Plants',
    iconName: 'Flower2',
    description: 'Fragrant and vibrant year-round blooming outdoor plants',
    image: '/images/green-vatika/categories/flowering.webp',
    count: 23,
  },
  {
    id: 'outdoor',
    name: 'Outdoor Plants',
    iconName: 'Trees',
    description: 'Heat-hardy sun-loving plants to beautify terraces & balconies',
    image: '/images/green-vatika/categories/outdoor.webp',
    count: 8,
  },
  {
    id: 'bonsai',
    name: 'Bonsai & Caudex',
    iconName: 'Sprout',
    description: 'Aged Adenium desert roses & sculpted succulent bonsai',
    image: '/images/green-vatika/categories/bonsai.webp',
    count: 4,
  },
  {
    id: 'pots',
    name: 'Pots & Planters',
    iconName: 'Package',
    description: 'Handcrafted baked terracotta clay gamlas & artisan pots',
    image: '/images/green-vatika/categories/pots.webp',
    count: 6,
  },
  {
    id: 'fragrant',
    name: 'Fragrant Plants',
    iconName: 'Flower2',
    description: 'Intoxicating native desi gulab, mogra & star chandani',
    image: '/images/green-vatika/categories/fragrant.webp',
    count: 7,
  },
  {
    id: 'climbers',
    name: 'Climbers & Vines',
    iconName: 'Trees',
    description: 'Vigorous blooming bougainvillea, aparajita & krishna kamal',
    image: '/images/green-vatika/categories/climbers.webp',
    count: 5,
  },
];

const allRawPlantsData: Plant[] = [
  {
    id: 'adenium-bonsai-desert-rose',
    name: 'Adenium Bonsai (Desert Rose)',
    botanicalName: 'Adenium obesum',
    category: 'Outdoor',
    price: 100,
    originalPrice: 180,
    rating: 4.9,
    reviewsCount: 128,
    image: '/images/green-vatika/flowering/Adenium_Bonsai_Rs100.webp',
    badge: 'Bestseller',
    discount: 44,
    description: 'Prized Adenium Obesum (Desert Rose) bonsai sapling featuring a swollen, water-storing sculptural caudex trunk and vibrant pink bell-shaped blooms. Extremely hardy in hot Indian weather, this sun-loving flowering succulent requires minimal watering and is a favorite for sunny terraces and balconies.',
    light: 'Direct Sunlight',
    water: 'Low (Once/Week)',
    difficulty: 'Easy',
    airPurifying: true,
    petFriendly: false,
    height: '1.0 - 1.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Position under 5-6 hours of unfiltered direct sunlight daily to maximize flowering.',
      'Allow the potting soil to dry out 100% completely before watering again.',
      'Thrives in a gritty, free-draining mix of coarse river sand, perlite, and garden soil.',
      'Shield from standing rainwater and frost to protect the succulent caudex.'
    ]
  },
  {
    id: 'bougainvillea-magenta',
    name: 'Bougainvillea (Kagaz Ke Phool)',
    botanicalName: 'Bougainvillea spectabilis',
    category: 'Outdoor',
    price: 160,
    originalPrice: 250,
    rating: 4.8,
    reviewsCount: 95,
    image: '/images/green-vatika/outdoor/Bougainvillea_Rs160.webp',
    badge: 'Trending',
    discount: 36,
    description: 'Spectacular fast-growing Bougainvillea covered in brilliant cascading magenta-pink paper-like bracts. Specially acclimatized for Indian balconies, terraces, and garden trellises, this drought-resilient flowering marvel blooms heaviest when placed under full sun.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: false,
    height: '2.0 - 3.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Requires full sun (at least 6 hours daily) — shade will reduce blooming.',
      'Water thoroughly then let top 2 inches dry; mild dry stress triggers intense flowering flushes.',
      'Prune stems lightly after each flowering cycle to maintain a bushy, compact form.',
      'Enrich with organic high-potash fertilizer or composted manure once a month.'
    ]
  },
  {
    id: 'desi-red-rose-gulab',
    name: 'Desi Red Rose (Fragrant Gulab)',
    botanicalName: 'Rosa damascena',
    category: 'Flowering',
    price: 70,
    originalPrice: 120,
    rating: 5.0,
    reviewsCount: 215,
    image: '/images/green-vatika/flowering/Red_Rose_Gulab_Rs70.webp',
    badge: 'Bestseller',
    discount: 41,
    description: 'Heritage Indian Desi Red Rose (Rosa damascena) celebrated for its intoxicating natural sweet fragrance and deep velvety crimson petals. Highly auspicious for temple puja offerings and organic rose water distillation, it brings classic charm to home gardens and balconies.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Intermediate',
    airPurifying: false,
    petFriendly: true,
    height: '1.5 - 2.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Loves 5-6 hours of direct morning sunlight and gentle open-air circulation.',
      'Water early morning directly at the soil base; avoid splashing leaves to prevent fungal spots.',
      'Snip off faded blooms (deadheading) to continuously encourage fresh bud development.',
      'Feed with aged cow dung manure (gobar khad) and mustard cake liquid tonic every 3 weeks.'
    ]
  },
  {
    id: 'yellow-marigold-genda',
    name: 'Yellow Marigold (Genda)',
    botanicalName: 'Tagetes erecta',
    category: 'Flowering',
    price: 45,
    originalPrice: 80,
    rating: 4.9,
    reviewsCount: 164,
    image: '/images/green-vatika/flowering/Yellow_Marigold_Genda_Rs45.webp',
    badge: 'Sale',
    discount: 44,
    description: 'Lush, heavy-blooming Yellow African Marigold (Tagetes erecta) crowned with vibrant pom-pom spherical golden flowers. A festive staple for Indian pujas and celebrations, its aromatic foliage naturally repels garden mosquitoes, aphids, and nematodes.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '1.0 - 1.8 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Demands 6+ hours of uninterrupted outdoor direct sun for prolific blooms.',
      'Water moderately whenever the upper soil layer feels dry to the touch.',
      'Pinch the main growing tip when sapling is 4-6 weeks old to trigger double branching.',
      'Gently pluck spent dry flowers to keep the plant blooming throughout the season.'
    ]
  },
  {
    id: 'dahlia-magenta-bloom',
    name: 'Dahlia (Dinnerplate Hybrid)',
    botanicalName: 'Dahlia pinnata',
    category: 'Flowering',
    price: 50,
    originalPrice: 90,
    rating: 4.8,
    reviewsCount: 82,
    image: '/images/green-vatika/flowering/Dahlia_Flower_Rs50.webp',
    badge: 'New',
    discount: 44,
    description: 'Showstopping hybrid Dinnerplate Dahlia showcasing massive, intricately layered blooms in mesmerizing deep magenta tones. A breathtaking focal point for outdoor flower beds, terrace gardens, and large patio containers during winter and spring.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Intermediate',
    airPurifying: false,
    petFriendly: true,
    height: '1.5 - 2.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Requires generous outdoor direct sunlight while sheltered from strong windy gusts.',
      'Water deeply at the base twice or thrice weekly; ensure pot has adequate drainage holes.',
      'Provide bamboo stake support to keep the stem upright as the dinnerplate bloom expands.',
      'Feed with bone meal or vermicompost every two weeks during the active budding period.'
    ]
  },
  {
    id: 'aparajita-blue-pea',
    name: 'Aparajita (Blue Butterfly Pea)',
    botanicalName: 'Clitoria ternatea',
    category: 'Flowering',
    price: 50,
    originalPrice: 85,
    rating: 4.9,
    reviewsCount: 76,
    image: '/images/green-vatika/flowering/Aparajita_Blue_Pea_Rs50.webp',
    hoverImage: '/images/green-vatika/flowering/Aparajita_Blue_Pea_Rs50_Closeup.webp',
    badge: 'Eco Choice',
    discount: 41,
    description: 'Sacred climbing flowering vine with royal blue conch-shaped flowers. Auspicious in Indian worship, nitrogen-fixing, and extremely easy to grow on balcony trellises and railings.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: true,
    petFriendly: true,
    height: '3.0 - 5.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Provide support trellis or balcony grill for climbing tendrils.',
      'Loves 4-6 hours of bright morning sunlight.',
      'Water regularly when topsoil dries; avoid water stagnation.',
      'Prune light tips to encourage denser flowering clusters.'
    ]
  },
  {
    id: 'mogara-arabian-jasmine',
    name: 'Mogara (Fragrant Arabian Jasmine)',
    botanicalName: 'Jasminum sambac',
    category: 'Flowering',
    price: 70,
    originalPrice: 120,
    rating: 5.0,
    reviewsCount: 142,
    image: '/images/green-vatika/flowering/Mogara_Arabian_Jasmine_Rs70.webp',
    badge: 'Bestseller',
    discount: 41,
    description: 'Intensely fragrant white star-shaped jasmine blossoms revered for gajras, garlands, and sacred rituals. Blooms in flushes from spring throughout Indian summers.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '1.5 - 3.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Requires at least 5 hours of direct outdoor sunlight.',
      'Keep potting soil fertile and moist with good drainage.',
      'Prune stems after blooming flush to spur new flowering shoots.',
      'Add mustard cake liquid fertilizer every 2 weeks.'
    ]
  },
  {
    id: 'chandani-crepe-jasmine',
    name: 'Chandani (Crepe Jasmine)',
    botanicalName: 'Tabernaemontana divaricata',
    category: 'Flowering',
    price: 60,
    originalPrice: 100,
    rating: 4.8,
    reviewsCount: 68,
    image: '/images/green-vatika/flowering/Chandani_Crepe_Jasmine_Rs60.webp',
    badge: 'Trending',
    discount: 40,
    description: 'Evergreen hardy shrub with snow-white pinwheel blossoms set against glossy dark green leaves. Continuous bloomer perfect for home entrances and patio pots.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: false,
    height: '2.0 - 4.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Thrives in bright sunlight to partial afternoon shade.',
      'Water thoroughly when upper soil feels dry.',
      'Prune annually to maintain a neat rounded shape.',
      'Feed with organic compost once every month.'
    ]
  },
  {
    id: 'krishna-kamal-passionflower',
    name: 'Krishna Kamal (Passion Flower)',
    botanicalName: 'Passiflora incarnata',
    category: 'Flowering',
    price: 50,
    originalPrice: 95,
    rating: 4.9,
    reviewsCount: 88,
    image: '/images/green-vatika/flowering/Krishna_Kamal_Passionflower_Rs50.webp',
    hoverImage: '/images/green-vatika/flowering/Krishna_Kamal_Passionflower_Rs50_Closeup.webp',
    badge: 'New',
    discount: 47,
    description: 'Fascinating exotic flower symbolizing the five Pandavas and hundred Kauravas in Indian mythology. Intricate purple and white corona with delicate fragrance.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Intermediate',
    airPurifying: false,
    petFriendly: true,
    height: '3.0 - 6.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Climbing vine requiring trellis, bamboo stake, or grill support.',
      'Requires 5-6 hours of outdoor sunlight.',
      'Water deeply twice weekly; well-drained sandy loam soil.',
      'Protect from strong dry loo winds during summer peak.'
    ]
  },
  {
    id: 'naurang-gaillardia-blanket-flower',
    name: 'Naurang Gaillardia (Blanket Flower)',
    botanicalName: 'Gaillardia pulchella',
    category: 'Flowering',
    price: 40,
    originalPrice: 75,
    rating: 4.9,
    reviewsCount: 94,
    image: '/images/green-vatika/flowering/Naurang_Gaillardia_Rs40.webp',
    hoverImage: '/images/green-vatika/flowering/Naurang_Gaillardia_Rs40_Alt.webp',
    badge: 'Trending',
    discount: 46,
    description: 'Resilient and radiant Naurang Gaillardia (Blanket Flower) sapling featuring blazing crimson-red petals fringed with golden yellow tips. An exceptional continuous bloomer throughout Indian summers and monsoons, highly drought-tolerant and ideal for sunny garden beds and terrace planters.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '1.0 - 1.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Thrives in 6+ hours of intense full sun daily.',
      'Water only when the topsoil feels dry to the touch; never allow water stagnation.',
      'Deadhead faded blooms periodically to boost fresh bud formation.',
      'Grow in well-draining garden soil enriched with vermicompost or leaf mold.'
    ]
  },
  {
    id: 'jatropha-coral-plant',
    name: 'Jatropha (Spicy Coral Bush)',
    botanicalName: 'Jatropha integerrima',
    category: 'Flowering',
    price: 80,
    originalPrice: 140,
    rating: 4.9,
    reviewsCount: 64,
    image: '/images/green-vatika/flowering/Jatropha_Coral_Rs80.webp',
    badge: 'Trending',
    discount: 43,
    description: 'Vibrant tropical evergreen shrub featuring striking star-shaped scarlet-crimson flower clusters year-round and sculpted lobed deep green foliage. Loves blazing Central Indian summer sun and attracts butterflies and hummingbirds effortlessly.',
    light: 'Direct Sunlight',
    water: 'Low (Once/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: false,
    height: '1.5 - 3.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Thrives best in 5-6 hours of full outdoor direct sunlight daily.',
      'Very drought-tolerant once rooted; water only when top 2 inches of soil feel dry.',
      'Light tip pruning after flowering keeps the shrub compact and bushy.',
      'Feed with balanced organic compost or bone meal once a month.'
    ]
  },
  {
    id: 'petunia-pink-bloom',
    name: 'Petunia (Pink Trumpet Hybrid)',
    botanicalName: 'Petunia × atkinsiana',
    category: 'Flowering',
    price: 45,
    originalPrice: 80,
    rating: 4.8,
    reviewsCount: 73,
    image: '/images/green-vatika/flowering/Petunia_Pink_Rs45.webp',
    badge: 'New',
    discount: 44,
    description: 'Cheerful flowering Petunia sapling prized for large, velvety coral-pink trumpet blooms with luminous cream throats. Ideal for sunny balcony railings, window boxes, and terrace borders with prolific blooming buds.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '0.8 - 1.2 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Place in bright sunlight (4-6 hours daily) for nonstop colorful flower flushes.',
      'Water gently near the soil base when upper soil feels slightly dry.',
      'Pinch off wilted flowers regularly to stimulate dozens of fresh buds.',
      'Use light, airy potting soil enriched with vermicompost.'
    ]
  },
  {
    id: 'gudhal-cream-hibiscus',
    name: 'Gudhal (Cream Red-Center Hibiscus)',
    botanicalName: 'Hibiscus rosa-sinensis',
    category: 'Flowering',
    price: 70,
    originalPrice: 125,
    rating: 4.9,
    reviewsCount: 112,
    image: '/images/green-vatika/flowering/Gudhal_Cream_Hibiscus_Rs70.webp',
    badge: 'Bestseller',
    discount: 44,
    description: 'Rare creamy-peach Indian Desi Hibiscus (Gudhal) variety showcasing large five-petalled blooms with a dramatic ruby-red center and golden-tipped stamen column. Sacred for daily worship and extraordinarily hardy in sunny home gardens.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: true,
    petFriendly: true,
    height: '1.8 - 3.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Provide 5-6 hours of unfiltered morning and afternoon sunlight.',
      'Keep potting soil evenly moist during summer heat with brisk drainage.',
      'Apply banana peel tonic or potash-rich organic compost every 2 weeks.',
      'Spray mild neem oil solution monthly to keep young shoots pest-free.'
    ]
  },
  {
    id: 'genda-orange-marigold',
    name: 'Classic Orange Marigold (Genda)',
    botanicalName: 'Tagetes erecta',
    category: 'Flowering',
    price: 40,
    originalPrice: 70,
    rating: 4.9,
    reviewsCount: 148,
    image: '/images/green-vatika/flowering/Genda_Orange_Rs40.webp',
    badge: 'Bestseller',
    discount: 43,
    description: 'Vibrant saffron-orange Desi Marigold (Genda) bearing tight, full pom-pom flowers on sturdy branching stems. Widely prized for Indian puja garlands, festive torans, and sunny terrace borders with strong natural pest resistance.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '1.0 - 1.8 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Give 6+ hours of full direct sunlight daily for deep orange blooms.',
      'Water at the soil base whenever the upper 1 inch feels dry.',
      'Pinch fading blooms to keep buds forming continuously.',
      'Mix a handful of aged vermicompost every 3 weeks.'
    ]
  },
  {
    id: 'ixora-scarlet-bush',
    name: 'Ixora (Scarlet Jungle Geranium)',
    botanicalName: 'Ixora coccinea',
    category: 'Flowering',
    price: 80,
    originalPrice: 135,
    rating: 4.8,
    reviewsCount: 74,
    image: '/images/green-vatika/flowering/Ixora_Red_Rs80.webp',
    badge: 'Trending',
    discount: 41,
    description: 'Hardy tropical evergreen shrub crowned with tight dome-shaped umbels of scarlet-red star florets and leathery dark green foliage. Flourishes effortlessly in warm Central Indian summers and monsoon gardens.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '1.2 - 2.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Needs 5-6 hours of bright direct morning or filtered afternoon sun.',
      'Prefers slightly acidic, well-draining loam mixed with leaf compost.',
      'Water when top layer dries; avoid soggy stagnant water.',
      'Scatter used washed chai patti or vermicompost monthly to prevent leaf yellowing.'
    ]
  },
  {
    id: 'sada-suhagan-periwinkle',
    name: 'Sada Suhagan (Pink Periwinkle)',
    botanicalName: 'Catharanthus roseus',
    category: 'Flowering',
    price: 35,
    originalPrice: 60,
    rating: 4.9,
    reviewsCount: 132,
    image: '/images/green-vatika/flowering/Sada_Suhagan_Periwinkle_Rs35.webp',
    badge: 'Eco Choice',
    discount: 42,
    description: 'Traditional all-season Indian Sada Suhagan (Sadabahar) bearing cheerful magenta-pink five-petalled blooms against glossy veined foliage. Thrives year-round through 45°C summer heat with minimal water or fuss.',
    light: 'Direct Sunlight',
    water: 'Low (Once/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: false,
    height: '0.8 - 1.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Place in full direct sun or bright balcony corners for non-stop daily blooms.',
      'Do not overwater; let soil dry slightly between waterings to avoid stem rot.',
      'Pinch tall soft shoot tips once a month to keep the bush compact.',
      'Protect from heavy continuous monsoon downpours in sandy-loam mix.'
    ]
  },
  {
    id: 'sevanti-yellow-chrysanthemum',
    name: 'Sevanti (Yellow Chrysanthemum)',
    botanicalName: 'Chrysanthemum indicum',
    category: 'Flowering',
    price: 50,
    originalPrice: 90,
    rating: 4.9,
    reviewsCount: 118,
    image: '/images/green-vatika/flowering/Sevanti_Yellow_Chrysanthemum_Rs50.webp',
    badge: 'Bestseller',
    discount: 44,
    description: 'Compact, densely branched Yellow Sevanti (Guldaudi) loaded with glowing golden chrysanthemum blooms and crisp buds. A winter balcony favorite across Madhya Pradesh that stays bright in medium clay gamlas.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: true,
    petFriendly: false,
    height: '1.0 - 1.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Provide 4-6 hours of bright winter sun for tight, vivid flower heads.',
      'Water only near the root zone to keep dense lower leaves fungus-free.',
      'Cut back spent stems near soil level after winter bloom finishes for next year suckers.',
      'Feed diluted mustard cake tonic (sarson khali) every 15 days during budding.'
    ]
  },
  {
    id: 'torenia-wishbone-flower',
    name: 'Torenia (Purple Wishbone Flower)',
    botanicalName: 'Torenia fournieri',
    category: 'Flowering',
    price: 45,
    originalPrice: 80,
    rating: 4.8,
    reviewsCount: 64,
    image: '/images/green-vatika/flowering/Torenia_Wishbone_Rs45.webp',
    badge: 'New',
    discount: 44,
    description: 'Cascading compact bloomer carpeted in velvety violet-blue trumpet flowers with creamy centers and golden stamen wishbones. Ideal for railing planters, hanging baskets, and bright morning-sun verandas.',
    light: 'Bright Indirect',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '0.6 - 1.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Loves bright morning sun or dappled semi-shade; shelter from harsh afternoon glare.',
      'Keep soil lightly moist but well-drained during peak summer heat.',
      'Lightly trim leggy runners to multiply flower buds.',
      'Top-dress monthly with fine vermicompost.'
    ]
  },
  {
    id: 'red-oleander-kaner',
    name: 'Red Oleander (Lal Kaner)',
    botanicalName: 'Nerium oleander',
    category: 'Outdoor',
    price: 70,
    originalPrice: 120,
    rating: 4.8,
    reviewsCount: 91,
    image: '/images/green-vatika/outdoor/Red_Oleander_Kaner_Rs70.webp',
    badge: 'Trending',
    discount: 42,
    description: 'Tough, heat-proof Indian Lal Kaner sapling displaying clusters of rosy crimson five-petalled blossoms framed by slender willow-like leaves. Built for exposed terraces, gate entrances, and roadside sunny planters.',
    light: 'Direct Sunlight',
    water: 'Low (Once/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: false,
    height: '2.0 - 4.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Requires 6+ hours of fierce direct outdoor sunlight daily.',
      'Very drought-hardy once established; allow upper 2 inches to dry between waterings.',
      'Wear gloves when pruning and keep sap away from pets and small children.',
      'Apply balanced organic cow dung compost every 4-6 weeks.'
    ]
  },
  {
    id: 'aster-daisy-bloom',
    name: 'Aster (Crimson & White Daisy Mix)',
    botanicalName: 'Callistephus chinensis',
    category: 'Flowering',
    price: 45,
    originalPrice: 80,
    rating: 4.7,
    reviewsCount: 53,
    image: '/images/green-vatika/flowering/Aster_Daisy_Rs45.webp',
    badge: 'New',
    discount: 44,
    description: 'Charming seasonal Garden Aster featuring layered quill-like magenta and crisp white daisy flowers with sunny golden centers. Adds delicate cut-flower elegance to sunlit balcony pots and window boxes.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '0.8 - 1.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Place in 4-5 hours of direct morning sun for upright sturdy stems.',
      'Keep potting soil moderately moist without wetting open flower heads.',
      'Pinch faded blooms promptly to trigger side flower shoots.',
      'Plant in loose garden loam mixed with 30% vermicompost.'
    ]
  },
  {
    id: 'begonia-wax-bloom',
    name: 'Begonia (Wax Leaf Bloom)',
    botanicalName: 'Begonia semperflorens',
    category: 'Flowering',
    price: 45,
    originalPrice: 80,
    rating: 4.8,
    reviewsCount: 61,
    image: '/images/green-vatika/flowering/Begonia_Wax_Rs45.webp',
    badge: 'New',
    discount: 44,
    description: 'Lush wax-leaved Begonia prized for waxy cupped emerald foliage and delicate rose-pink or ivory blossoms. Thrives happily in bright verandas, shaded sit-outs, and east-facing morning-sun windows.',
    light: 'Bright Indirect',
    water: 'Low (Once/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: false,
    height: '0.6 - 1.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Grows best in bright filtered light or gentle 2-hour morning sunlight.',
      'Wait until top inch dries before watering gently around the soil rim.',
      'Requires fast drainage with coarse sand or cocopeat mix.',
      'Avoid misting foliage at night to prevent powdery mildew.'
    ]
  },
  {
    id: 'begum-bahar-tibouchina',
    name: 'Begum Bahar (Princess Flower Bush)',
    botanicalName: 'Tibouchina urvilleana',
    category: 'Outdoor',
    price: 140,
    originalPrice: 220,
    rating: 4.9,
    reviewsCount: 49,
    image: '/images/green-vatika/outdoor/Begum_Bahar_Tibouchina_Rs140.webp',
    badge: 'Trending',
    discount: 36,
    description: 'Prized ornamental Begum Bahar shrub recognized by soft velvety ribbed deep-green leaves that produce regal royal-purple blooms across warm seasons. Well-rooted sturdy bush ready for 10-12 inch terrace gamlas.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Intermediate',
    airPurifying: false,
    petFriendly: true,
    height: '1.5 - 3.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Provide 4-5 hours of bright morning sunlight; shield from scorching noon Loo.',
      'Water consistently when the top inch begins drying out.',
      'Prune tips gently after flowering waves for a fuller rounded canopy.',
      'Use fertile garden soil enriched with leaf mold and aged gobar khad.'
    ]
  },
  {
    id: 'dianthus-sweet-william',
    name: 'Dianthus (Garden Carnation Clump)',
    botanicalName: 'Dianthus chinensis',
    category: 'Flowering',
    price: 45,
    originalPrice: 75,
    rating: 4.8,
    reviewsCount: 58,
    image: '/images/green-vatika/flowering/Dianthus_Carnation_Rs45.webp',
    badge: 'Sale',
    discount: 40,
    description: 'Healthy, dense grassy tuft of Sweet William Dianthus ready to burst into fringed clove-scented pink, red, and bi-color carnation flowers. Compact border performer for balcony pots and terracotta bowls.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: false,
    height: '0.6 - 1.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Give 4-6 hours of bright open sun for sturdy non-floppy stems.',
      'Allow top soil to dry slightly between waterings; hates soggy clay.',
      'Trim spent flower stalks down to the leafy base to trigger second blooms.',
      'Add light vermicompost monthly during winter-spring growth.'
    ]
  },
  {
    id: 'gerbera-daisy-duo',
    name: 'Gerbera Daisy (African Daisy)',
    botanicalName: 'Gerbera jamesonii',
    category: 'Flowering',
    price: 160,
    originalPrice: 250,
    rating: 4.9,
    reviewsCount: 84,
    image: '/images/green-vatika/flowering/Gerbera_Daisy_Rs160.webp',
    badge: 'Bestseller',
    discount: 36,
    description: 'Showy long-stalked Gerbera Daisy plant bursting with bold velvet crimson or sunny yellow layered blooms above scalloped rosette leaves. Grown in rich aerated pot mix for long-lasting balcony and veranda display.',
    light: 'Bright Indirect',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Intermediate',
    airPurifying: true,
    petFriendly: true,
    height: '1.0 - 1.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Keep the crown slightly above soil line while potting so water never pools at the base.',
      'Give bright morning sunlight with light afternoon shade in peak summer.',
      'Water gently around pot edges twice or thrice weekly when topsoil dries.',
      'Feed diluted organic liquid potash or banana peel fertilizer every 2 weeks.'
    ]
  },
  {
    id: 'juhi-sweet-jasmine',
    name: 'Juhi (Fragrant Night Jasmine)',
    botanicalName: 'Jasminum auriculatum',
    category: 'Flowering',
    price: 80,
    originalPrice: 135,
    rating: 4.9,
    reviewsCount: 72,
    image: '/images/green-vatika/flowering/Juhi_Jasmine_Rs80.webp',
    badge: 'Eco Choice',
    discount: 41,
    description: 'Aromatic heritage Indian Juhi climber celebrated for delicate starry white blossom sprays that perfume courtyards after dusk. Vigorous nursery sapling ready for trellis arches, balcony grills, or gate pillars.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '2.0 - 4.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Offer 5-6 hours of direct sunlight and a sturdy grill or bamboo support.',
      'Water evenly during warm spring-summer months without stagnation.',
      'Prune lightly before spring onset to promote heavy scented bud clusters.',
      'Fertilize monthly with aged cow dung manure and mustard cake tonic.'
    ]
  },
  {
    id: 'madhu-kamini-murraya',
    name: 'Madhu Kamini (Orange Jessamine)',
    botanicalName: 'Murraya paniculata',
    category: 'Outdoor',
    price: 100,
    originalPrice: 170,
    rating: 4.9,
    reviewsCount: 97,
    image: '/images/green-vatika/outdoor/Madhu_Kamini_Murraya_Rs100.webp',
    badge: 'Bestseller',
    discount: 41,
    description: 'Evergreen Madhu Kamini shrub prized for glossy dark-emerald pinnate foliage and sweet citrus-scented white flower flushes. Shapes cleanly into compact balcony hedges or specimen terrace terracotta pots.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: true,
    petFriendly: true,
    height: '1.5 - 3.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Thrives in 5+ hours of bright direct sun for frequent fragrant flower waves.',
      'Water deeply when topsoil feels dry; tolerates mild heat stress well.',
      'Shape lightly with clean shears to keep foliage lush and bushy.',
      'Feed aged vermicompost plus a teaspoon of Epsom salt twice a season.'
    ]
  },
  {
    id: 'madhumalti-rangoon-creeper',
    name: 'Madhumalti (Rangoon Creeper)',
    botanicalName: 'Combretum indicum',
    category: 'Outdoor',
    price: 150,
    originalPrice: 240,
    rating: 4.9,
    reviewsCount: 106,
    image: '/images/green-vatika/outdoor/Madhumalti_Rangoon_Creeper_Rs150.webp',
    badge: 'Trending',
    discount: 38,
    description: 'Fast-climbing Indian Madhumalti vine famed for pendulous clusters that open pure white, blush pink, and deepen to ruby red with honey-sweet evening fragrance. Hardy climber for boundary gates, pergolas, and wide balconies.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '2.0 - 5.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Needs 6 hours of direct sunlight and strong railing or arch support.',
      'Pot in a deep 12-14 inch clay or cement planter for vigorous climbing blooms.',
      'Water 2-3 times weekly once rooted; loves monsoon rain.',
      'Prune old dry runners in winter to wake lush spring flowering.'
    ]
  },
  {
    id: 'nag-champa-plumeria',
    name: 'Nag Champa (Bridal Plumeria)',
    botanicalName: 'Plumeria pudica',
    category: 'Flowering',
    price: 110,
    originalPrice: 185,
    rating: 4.9,
    reviewsCount: 89,
    image: '/images/green-vatika/flowering/Nag_Champa_Plumeria_Rs110.webp',
    badge: 'Trending',
    discount: 41,
    description: 'Sculptural evergreen Nag Champa boasting unmistakable cobra-hood shaped glossy leaves and abundant bouquets of pure white five-petalled blooms. Low-maintenance terrace showstopper hardy in scorching sun.',
    light: 'Direct Sunlight',
    water: 'Low (Once/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: false,
    height: '1.5 - 3.0 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Loves 6+ hours of full direct sun; blooms practically non-stop March to November.',
      'Use coarse porous soil (sand + garden loam) so milky stems never rot.',
      'Water only when upper 2 inches dry completely.',
      'Handle cut stems carefully as white sap irritates sensitive skin.'
    ]
  },
  {
    id: 'salvia-scarlet-sage',
    name: 'Salvia (Scarlet & Purple Sage)',
    botanicalName: 'Salvia splendens',
    category: 'Flowering',
    price: 45,
    originalPrice: 75,
    rating: 4.8,
    reviewsCount: 62,
    image: '/images/green-vatika/flowering/Salvia_Splendens_Rs45.webp',
    badge: 'New',
    discount: 40,
    description: 'Upright spikes packed with vivid velvet scarlet and royal purple tubular florets framed by fresh heart-shaped foliage. Magnet for garden butterflies and sunbirds through autumn, winter, and cool spring mornings.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '0.8 - 1.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Grow in 4-6 hours of bright direct morning sun.',
      'Keep potting soil evenly moist without waterlogging.',
      'Cut off spent flower spikes cleanly to spark fresh side spikes.',
      'Mix vermicompost every 2-3 weeks during peak flowering.'
    ]
  },
  {
    id: 'tecoma-yellow-bells',
    name: 'Tecoma (Golden Bells Shrub)',
    botanicalName: 'Tecoma stans',
    category: 'Outdoor',
    price: 80,
    originalPrice: 140,
    rating: 4.8,
    reviewsCount: 77,
    image: '/images/green-vatika/outdoor/Tecoma_Yellow_Bells_Rs80.webp',
    badge: 'Eco Choice',
    discount: 43,
    description: 'Sun-loving native Tecoma sapling (Gauri Chori) admired for bright serrated foliage and showy clusters of sunny golden trumpet blooms. Almost indestructible in Central Indian heat and terrace wind.',
    light: 'Direct Sunlight',
    water: 'Low (Once/Week)',
    difficulty: 'Easy',
    airPurifying: true,
    petFriendly: true,
    height: '1.5 - 3.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Give maximum direct sun (6+ hours) for year-round trumpet flower clusters.',
      'Water deeply once upper soil dries; handles dry spells effortlessly.',
      'Pinch main leader tip to shape into a dense bushy patio plant.',
      'Feed aged organic cow dung compost monthly in growing months.'
    ]
  },
  {
    id: 'zinnia-garden-bloom',
    name: 'Zinnia (Classic Cream-Lime Bloom)',
    botanicalName: 'Zinnia elegans',
    category: 'Flowering',
    price: 45,
    originalPrice: 75,
    rating: 4.8,
    reviewsCount: 55,
    image: '/images/green-vatika/flowering/Zinnia_Bloom_Rs45.webp',
    badge: 'New',
    discount: 40,
    description: 'Crisp double-layered Cream-Lime Zinnia bloomer grown fresh for sunny garden beds, courtyard pots, and pollinator borders. Flourishes quickly in Indian warmth with cheerful, long-lasting flower heads.',
    light: 'Direct Sunlight',
    water: 'Moderate (2-3 Times/Week)',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '0.8 - 1.5 ft',
    potSize: 'Standard Nursery Grower Bag (Pot Optional Add-on)',
    careInstructions: [
      'Place under 5-6 hours of direct outdoor sun.',
      'Water at soil level only; keep foliage dry to prevent mildew.',
      'Snip spent flowers just above a leaf pair to double branching.',
      'Fertilize lightly every 3 weeks with vermicompost.'
    ]
  },
  {
    id: 'handcrafted-terracotta-planter',
    name: 'Handcrafted Terracotta Clay Gamla (8-Inch)',
    botanicalName: 'Artisan Clay Planter',
    category: 'Pots',
    price: 60,
    originalPrice: 100,
    rating: 4.9,
    reviewsCount: 156,
    image: '/images/green-vatika/pots/terracotta_pot_preview.webp',
    badge: 'Bestseller',
    discount: 40,
    description: 'Natural baked earthen terracotta clay planter handcrafted by local artisans. Features micro-porous breathable walls that cool roots by 8°C in summer, pre-drilled drainage hole, and matching saucer.',
    light: 'Direct Sunlight',
    water: 'Low Maintenance',
    difficulty: 'Easy',
    airPurifying: false,
    petFriendly: true,
    height: '8 inch diameter x 7 inch depth',
    potSize: '8 inch earthen gamla',
    careInstructions: [
      'Soak in water for 24 hours before first planting.',
      'Allows roots to breathe from all sides, preventing root rot.',
      'Cleans easily with water and soft sponge.',
      '100% natural, eco-friendly and biodegradable.'
    ]
  }
];

// Active nursery plants (hidden varieties excluded from shop display)
export const plantsData: Plant[] = allRawPlantsData.filter((plant) => !plant.hidden);

export const servicesData: Service[] = [
  {
    id: '1',
    title: 'Balcony & Terrace Garden Setup',
    iconName: 'Sun',
    description: 'Transform unused balconies into lush flowering paradises with custom planters, drip irrigation, and sunlight-matched plants.',
    features: ['Custom 3D Layout Plan', 'Organic Potting Soil Mix', 'Drip Watering Installation', 'Seasonal Bloom Guarantee'],
    priceTag: 'From ₹2,499',
    image: '/images/green-vatika/categories/outdoor.webp'
  },
  {
    id: '2',
    title: 'Garden Landscaping & Lawn Care',
    iconName: 'Trees',
    description: 'Complete landscape design, lawn laying, flowering hedges, and rockery setups for villas, farmhouses, and commercial spaces.',
    features: ['Site Soil Assessment', 'Lawn Turf Installation', 'Flowering Shrub Bordering', 'Pathway Lighting Setup'],
    priceTag: 'From ₹9,999',
    image: '/images/green-vatika/hero/hero_green_vatika_nursery.webp'
  },
  {
    id: '3',
    title: 'Plant Doctor & Health Consultation',
    iconName: 'ShieldCheck',
    description: 'Experiencing yellow leaves, lack of flowering, or insect pests? Get a 1-on-1 diagnosis and treatment by senior horticulturists.',
    features: ['Detailed Diagnosis Report', 'Custom Care Prescription', 'Organic Neem Tonic Sample', 'WhatsApp Direct Support'],
    priceTag: '₹199 / consultation',
    image: '/images/green-vatika/categories/flowering.webp'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Rajesh Patel',
    role: 'Terrace Gardener (Narsinghpur, MP)',
    avatar: 'RP',
    rating: 5,
    comment: 'Teen Puliya nursery par jakar maine Bougainvillea aur Desi Gulab liye the. 3 mahine ho gaye hain, dono plants me continuously heavy blooming ho rahi hai. Inka gobar khad mix aur advice sach me lajawab hai!',
    purchasedPlant: 'Bougainvillea & Desi Gulab',
    verified: true
  },
  {
    id: '2',
    name: 'Ananya Sharma',
    role: 'Home Gardener (Jabalpur, MP)',
    avatar: 'AS',
    rating: 5,
    comment: 'WhatsApp par order karne par bina kisi jhanjhat ke safe root-ball packaging me plants deliver huye. Adenium Bonsai ka caudex bahut healthy aur swollen hai. Green Vatika ki personalized care guidance best hai!',
    purchasedPlant: 'Adenium Desert Rose Bonsai',
    verified: true
  },
  {
    id: '3',
    name: 'Pooja Deshmukh',
    role: 'Balcony Decorator (Bhopal, MP)',
    avatar: 'PD',
    rating: 5,
    comment: 'Diwali ke samay maine inke Yellow Marigold (Genda) aur terracotta gamle order kiye the. Poori balcony peele phoolon se bhar gayi aur padosi bhi tareef kar rahe the. 100% authentic local nursery quality!',
    purchasedPlant: 'Yellow Marigold & Terracotta Gamla',
    verified: true
  },
  {
    id: '4',
    name: 'Dr. Amit Kulkarni',
    role: 'Professor & Plant Collector (Indore, MP)',
    avatar: 'AK',
    rating: 5,
    comment: 'Dinnerplate Dahlia aur Desi Red Rose ke plants itne fresh aur disease-free mile ki main impress ho gaya. Red note me pehle hi clear tha ki pot included nahi hai, to maine unka handcrafted terracotta gamla add karwaya.',
    purchasedPlant: 'Dinnerplate Dahlia & Terracotta Pot',
    verified: true
  }
];

export const blogPostsData: BlogPost[] = [
  {
    "id": "1",
    "title": "Which Outdoor Flowering Plants Actually Handle 45°C Indian Balconies?",
    "excerpt": "Most fancy foliage pots wilt on concrete balconies by May. Here are the flowering plants we actually see survive Narsinghpur heat, along with their real drawbacks.",
    "author": "Rajkumar Patel",
    "authorRole": "Founder, Green Vatika Nursery",
    "date": "November 18, 2026",
    "readTime": "6 min read",
    "category": "Outdoor Gardening",
    "image": "/images/green-vatika/categories/flowering.webp",
    "tags": [
      "balcony plants",
      "summer flowers",
      "outdoor plants India",
      "heat hardy",
      "Narsinghpur"
    ],
    "relatedPlantIds": [
      "bougainvillea-magenta",
      "adenium-bonsai-desert-rose",
      "naurang-gaillardia-blanket-flower",
      "jatropha-coral-plant"
    ],
    "tableOfContents": [
      "Why balcony pots fail every May",
      "Heat-hardy bloomers we trust (with honest caveats)",
      "Clay pots beat plastic in direct sun",
      "Sarson khali & gobar khad without root burn"
    ],
    "sections": [
      {
        "heading": "Why balcony pots fail every May",
        "paragraphs": [
          "Walk onto a west-facing concrete balcony at 3 PM in May and you don't need a thermometer to know something is wrong. Tiles radiate heat well past sunset, and warm dry wind pulls water out of soft leaves faster than tiny potted roots can pull it back up.",
          "At our Teen Puliya nursery beds in Narsinghpur, half the distressed plants customers bring back in summer aren't sick with disease. They are shade-net foliage plants bought for harsh afternoon sun. Don't waste money putting delicate indoor ferns outside in April unless your balcony has proper green net cover."
        ]
      },
      {
        "heading": "Heat-hardy bloomers we trust (with honest caveats)",
        "paragraphs": [
          "Native and well-acclimatized tropical plants react very differently to intense sun. They carry thicker stems, papery bracts, or water-storing bases built for Indian summers. Even so, every variety comes with its own quirk you should know before buying."
        ],
        "table": {
          "caption": "Field notes from our outdoor nursery beds",
          "headers": [
            "Plant",
            "Sun Needed",
            "Water Habit",
            "Honest Catch"
          ],
          "rows": [
            [
              "Bougainvillea (₹160)",
              "6+ hrs direct",
              "Let top 2 inches dry",
              "Sharp thorns near walkways; too much water = zero flowers"
            ],
            [
              "Adenium Bonsai (₹100)",
              "5-6 hrs open sun",
              "Once soil dries out",
              "Sheds leaves in Dec cold; rots fast if rainwater sits"
            ],
            [
              "Naurang Gaillardia (₹40)",
              "5-6 hrs sun",
              "Moderate",
              "Stray tall stems lean unless trimmed back gently"
            ],
            [
              "Jatropha Coral Bush (₹80)",
              "Full sun",
              "Once soil dries",
              "Milky sap irritates skin, so keep clear of toddlers & pets"
            ],
            [
              "Mogara Jasmine (₹70)",
              "5 hrs sun",
              "Keep evenly moist",
              "Blooms in waves, not year-round; needs winter-end pruning"
            ],
            [
              "Chandani Crepe Jasmine (₹60)",
              "4-6 hrs sun",
              "2-3 times a week",
              "Needs bigger 10-inch pot after its first year"
            ],
            [
              "Desi Rose (₹70)",
              "Morning sun",
              "Every 2nd day",
              "Flower size shrinks slightly during peak 44°C May heat"
            ]
          ]
        },
        "bulletPoints": [
          "Give any newly shifted nursery plant 4 to 5 days in bright morning sun before pushing it into harsh noon glare.",
          "With Bougainvillea, mild dry stress triggers heavy pink or magenta bracts, so stop pouring water every evening if it only grows long green shoots.",
          "Gaillardia keeps throwing red-gold blooms cleanly while neighbours' seasonal winter pots dry out."
        ]
      },
      {
        "heading": "Clay pots beat plastic in direct sun",
        "paragraphs": [
          "People often pick glossy dark plastic tubs because they weigh next to nothing and don't stain balcony tiles. Out in open sun, dark plastic acts like a microwave around the rootball.",
          "Raw fired clay (mitti ka gamla) sweats microscopic moisture out through its sides. That tiny bit of evaporation cools soil by several degrees on the exact same principle as an earthen water matka. Keep glazed ceramic and plastic for shaded living-room corners; give sun-baked plants porous terracotta."
        ],
        "callout": "Soak every brand-new clay gamla in a bucket of water overnight before potting. Bone-dry terracotta drinks moisture straight out of your sapling's rootball within an hour."
      },
      {
        "heading": "Sarson khali and gobar khad without root burn",
        "paragraphs": [
          "Wait at least 10 days after shifting a polybag plant into its pot before feeding anything. Fresh roots need calm damp soil, not fertilizer.",
          "Once settled, mix two handfuls of dark, crumbly, fully aged gobar khad into loosened topsoil once a month. Never use pale fresh dung, because it heats up as it decomposes and scorches feeder roots. For extra bud count, soak 100 grams of mustard cake (sarson khali) in two liters of water outside for four days. Fair warning: the bucket smells pretty rough by day three, so keep a loose lid on away from bedroom windows. Dilute that thick paste with ten liters of plain water until it looks like weak tea, then pour one mug per pot every two weeks."
        ]
      }
    ],
    "content": [
      "Walk onto a west-facing balcony at 3 PM in May and concrete tiles radiate heat well past sunset, and soft shade plants simply won't survive there.",
      "Acclimatized performers like Bougainvillea, Adenium, Naurang Gaillardia, Jatropha, and Mogara thrive in open sunlight when potted in breathable terracotta clay gamlas.",
      "Hold off on feeding for 10 days after repotting, then alternate old dark gobar khad with lightly diluted fermented sarson khali water."
    ]
  },
  {
    "id": "2",
    "title": "Why Newly Bought Desi Gulab Stops Blooming at Home (And What Works)",
    "excerpt": "Customers often ask why a rose covered in buds at the nursery stops flowering two weeks later. Here is how polybag roots, kali mitti, and morning sun make all the difference.",
    "author": "Ramesh Patel",
    "authorRole": "Greenhouse & Propagation Head",
    "date": "November 12, 2026",
    "readTime": "7 min read",
    "category": "Flowering Care",
    "image": "/images/green-vatika/flowering/Red_Rose_Gulab_Rs70.webp",
    "tags": [
      "desi gulab",
      "rose care",
      "potting mix",
      "rose pruning",
      "organic rose care"
    ],
    "relatedPlantIds": [
      "desi-red-rose-gulab",
      "handcrafted-terracotta-planter",
      "yellow-marigold-genda",
      "mogara-arabian-jasmine"
    ],
    "tableOfContents": [
      "The polybag mistake that stalls new roses",
      "A drained potting mix using local soil",
      "Morning light and root-level watering",
      "Cutting spent blooms so two shoots replace one",
      "Curled buds, black spots & pale leaves"
    ],
    "sections": [
      {
        "heading": "The polybag mistake that stalls new roses",
        "paragraphs": [
          "Every week someone walks up to our counter with the exact same worry: 'Bhaiya, jab laaye the tab teen kaliyan thin, ab ek bhi phool nahi aa raha.' Most of the time, the rose isn't weak. It got shocked on Day One.",
          "When shifting a ₹70 rose out of its black nursery polybag, don't wash or crumble the nursery soil off bare roots in dry weather. Slit the plastic cleanly down one seam, keep the existing soil clump intact, and slide it straight into a seasoned clay pot filled around the sides with loose mix. If your backyard has sticky black cotton soil (kali mitti), mixing it straight into a pot turns into brick after three waterings."
        ]
      },
      {
        "heading": "A drained potting mix using local soil",
        "paragraphs": [
          "Roses like regular nutrition, yet suffocate fast if rainwater pools around the roots. Mixing plain river sand (ret) and neem cake keeps air moving so water drains within seconds."
        ],
        "table": {
          "caption": "Simple 4-part mix we use for potted roses",
          "headers": [
            "What goes in",
            "Share",
            "Why it helps"
          ],
          "rows": [
            [
              "Clean garden loam",
              "40%",
              "Holds moisture gently and anchors the bush"
            ],
            [
              "Aged cow dung or vermicompost",
              "30%",
              "Slow organic nutrition without chemical root scorch"
            ],
            [
              "Coarse river sand / ret",
              "20%",
              "Stops heavy soil from packing shut after watering"
            ],
            [
              "Neem khali (neem cake)",
              "10%",
              "Keeps termites, grubs and fungal rot out of the pot"
            ]
          ]
        }
      },
      {
        "heading": "Morning light and root-level watering",
        "paragraphs": [
          "Put your rose pot where morning sun hits it directly from 7 AM to noon. Morning warmth dries overnight dew off foliage quickly, which stops black-spot spores before they start. Give a plant 5-6 hours of clean sun and bud color stays deep.",
          "Water quietly at soil level rather than splashing from overhead. Wetting open petals with a spray pipe causes grey rot in winter fog and invites fungal spotting on lower leaves. Check the top inch of soil with one finger first. If it still feels damp and cool, skip watering till the next morning."
        ]
      },
      {
        "heading": "Cutting spent blooms so two shoots replace one",
        "paragraphs": [
          "Leaving dried petals stuck on a stem tells the rose bush its job is done. The moment a flower drops its outer petals, snip that stem diagonally just above the first healthy five-leaf shoot below the flower.",
          "Fresh blooms only arrive on new soft reddish shoots. In central India, save heavier pruning (cutting woody branches down by roughly a third) for mid-October once monsoon heat cools down. Anytime you cut a stem thicker than a pencil, smear a tiny pinch of ordinary haldi (turmeric) or antifungal paste over the fresh cut so stem dieback can't creep down."
        ],
        "bulletPoints": [
          "Always wipe shears clean before moving from a sick rose pot to a healthy one.",
          "Remove thin, inward-crossing dry twigs near the base so air flows through the center of the bush.",
          "Wait 10 days after heavier October pruning before adding bone meal or gobar khad."
        ]
      },
      {
        "heading": "Curled buds, black spots & pale leaves",
        "paragraphs": [
          "If new baby leaves curl downward and look stunted, thrips or aphids are hiding underneath sucking sap. Spray diluted cold-pressed neem oil (about 3 ml per liter of water with two drops of liquid soap so it mixes) under the leaves right around sunset every 10 days until new growth opens flat.",
          "Used morning chai patti works well as a gentle home booster too. Just wash out every drop of milk and sugar under tap water, dry the tea leaves in sun for a day, and scatter two spoons over the soil once a month."
        ],
        "callout": "Don't throw spoiled tea with milk straight into pots. Sugary milky residue attracts red ants and fungus gnats within 24 hours."
      }
    ],
    "content": [
      "Keep the nursery polybag rootball intact when shifting a Desi Rose into an 8-to-10 inch clay pot, and lighten heavy kali mitti with river sand and aged compost.",
      "Morning sunlight plus soil-level watering stops black spot far better than expensive sprays.",
      "Deadhead spent blooms down to a five-leaf shoot and seal thicker pruning cuts with turmeric paste to push fresh flowering canes."
    ]
  },
  {
    "id": "3",
    "title": "Adenium Bonsai Care: Plump Caudex, Brick-Chip Soil & Monsoon Survival",
    "excerpt": "Bought a young ₹100 Adenium and wondering when the trunk gets fat? Practical notes on brick-piece gritty mix, lifting roots in spring, and not drowning it in winter.",
    "author": "Rajkumar Patel",
    "authorRole": "Founder, Green Vatika Nursery",
    "date": "November 6, 2026",
    "readTime": "7 min read",
    "category": "Bonsai & Succulents",
    "image": "/images/green-vatika/flowering/Adenium_Bonsai_Rs100.webp",
    "tags": [
      "adenium bonsai",
      "desert rose",
      "caudex care",
      "succulent soil",
      "monsoon rot"
    ],
    "relatedPlantIds": [
      "adenium-bonsai-desert-rose",
      "handcrafted-terracotta-planter",
      "bougainvillea-magenta",
      "naurang-gaillardia-blanket-flower"
    ],
    "tableOfContents": [
      "Honest truth about young ₹100 Adenium saplings",
      "Making gritty mix using red brick pieces",
      "Lifting the caudex 1 inch every spring",
      "The thumb-squeeze water test, rain & winter"
    ],
    "sections": [
      {
        "heading": "Honest truth about young ₹100 Adenium saplings",
        "paragraphs": [
          "Look online and you'll see massive basketball-trunk Adeniums covered in fifty flowers. When a real ₹100 nursery starter sapling arrives, its stem looks modest and slim. That doesn't mean anything is wrong with the plant. Thick bonsai shapes are built over two or three warm seasons through gritty drainage and root lifting.",
          "Nearly every Adenium lost in Indian homes dies from kindness, not neglect. It stores water inside its swollen base (caudex), just like a desert succulent. Pour water every morning out of habit and that soft pale base turns mushy before you notice."
        ]
      },
      {
        "heading": "Making gritty mix using red brick pieces",
        "paragraphs": [
          "You don't have to hunt down pricey imported pumice if your town hardware shop doesn't stock it. Ordinary fired red construction brick broken into pea-sized chips works cleanly as long as you wash or sieve out fine red powder first."
        ],
        "table": {
          "caption": "Fast-draining Adenium mix (water runs clear in 3 seconds)",
          "headers": [
            "Ingredient",
            "Part",
            "Role in pot"
          ],
          "rows": [
            [
              "Coarse river sand / badarpur",
              "35%",
              "Keeps water channels wide open"
            ],
            [
              "Crushed red brick chips / cinder",
              "25%",
              "Holds tiny pockets of oxygen around feeder roots"
            ],
            [
              "Sieved light garden soil",
              "20%",
              "Gives roots just enough grip"
            ],
            [
              "Vermicompost or leaf mold",
              "15%",
              "Gentle steady nutrients without compaction"
            ],
            [
              "Crushed wood charcoal",
              "5%",
              "Helps keep fungus and sour rot away"
            ]
          ]
        }
      },
      {
        "heading": "Lifting the caudex 1 inch every spring",
        "paragraphs": [
          "Most of the thick swollen part of a young Desert Rose sits hidden underground. Every February or March when warm afternoons return, gently tip the plant out, brush old mix off the roots, and prune thin tangled feeder hairs.",
          "Here is the trick that scares first-timers: wipe any wet spots dry and leave the uprooted Adenium resting in bright shade for two whole days before repotting. Letting tiny root nicks dry and seal stops bacterial rot dead in its tracks. When planting back into a shallow wide clay dish, lift it roughly an inch higher than before so the pale swollen waist sits cleanly above soil. Open sunlight quickly tans and widens that exposed section."
        ],
        "bulletPoints": [
          "Choose a shallow, wide clay bowl instead of a tall narrow pot so roots spread sideways.",
          "Cut tall bare stems back cleanly in mid-February to split one shoot into two or three flowering tips.",
          "Dust fresh stem cuts right away with ordinary kitchen cinnamon powder (dalchini) or haldi."
        ]
      },
      {
        "heading": "The thumb-squeeze water test, rain & winter",
        "paragraphs": [
          "Instead of watering by calendar days, gently press the swollen caudex between thumb and finger. Firm like a green guava? Leave it dry. Slightly spongy or soft? Give one thorough soak till water pours from the bottom hole, then leave it alone till bone dry again.",
          "Two weather windows need care. First, in continuous July-August monsoon rain, tuck pots under a balcony chhajja so rain can't pool around the neck for days. Second, once December nights slip near 10-12°C, Adenium drops its yellow leaves and goes quiet till February. Don't panic or feed it fertilizer during cold rest. Cut water back to a light sip once every 15-20 days until spring warmth wakes fresh buds."
        ],
        "callout": "If leaves show pale white dust marks from nursery overhead watering, wipe them gently with a damp soft cloth, and never mist Adenium foliage late in the evening."
      }
    ],
    "content": [
      "Overwatering kills far more Adeniums than summer heat. Test caudex firmness gently with your fingers before pouring water.",
      "Build a super-porous mix using coarse river sand, crushed brick chips, and charcoal so rainwater drains within seconds.",
      "Lift the rootball an inch higher every spring, dry bare roots in shade for two days before repotting, and cut water drastically during December cold dormancy."
    ]
  },
  {
    "id": "4",
    "title": "Mitti Ka Gamla vs Plastic Pots: What Happens Inside Your Pot in May",
    "excerpt": "Plastic pots stay tidy indoors, yet fry feeder roots on hot terraces. Here is why raw fired terracotta cools soil naturally and how white salt rings help you.",
    "author": "Kavita Verma",
    "authorRole": "Plant Health & Soil Nutrition Specialist",
    "date": "November 1, 2026",
    "readTime": "6 min read",
    "category": "Planters & Soil",
    "image": "/images/green-vatika/categories/pots.webp",
    "tags": [
      "mitti ka gamla",
      "terracotta vs plastic",
      "root rot",
      "summer planters"
    ],
    "relatedPlantIds": [
      "handcrafted-terracotta-planter",
      "desi-red-rose-gulab",
      "adenium-bonsai-desert-rose",
      "dahlia-magenta-bloom"
    ],
    "tableOfContents": [
      "Why nursery polybags don't overheat like solo balcony tubs",
      "Clay vs Plastic vs Ceramic in Indian conditions",
      "That chalky white crust on clay pots is good news",
      "Don't skip overnight soaking on new clay gamlas"
    ],
    "sections": [
      {
        "heading": "Why nursery polybags don't overheat like solo balcony tubs",
        "paragraphs": [
          "People sometimes ask why plants sit happily inside thin black grow bags at our Narsinghpur nursery when we advise moving them into clay at home. In the nursery, hundreds of polybags sit packed shoulder-to-shoulder on cool damp soil beds under filtered shade. Direct sun almost never hits the black sides.",
          "Put that same black plastic container all by itself on pale terrace tiles in 43°C heat and the side walls turn burning hot by lunchtime. Even when you water daily, tender surface roots cook inside hot wet plastic and leaves droop as if thirsty."
        ]
      },
      {
        "heading": "Clay vs Plastic vs Ceramic in Indian conditions",
        "paragraphs": [
          "Every planter material has its place depending on whether the pot stays indoors on a wooden shelf or bakes outside under sun and monsoon rain."
        ],
        "table": {
          "caption": "Real-world trade-offs across planter materials",
          "headers": [
            "Pot Type",
            "Breathes Air?",
            "May Sun Behavior",
            "Honest Downside"
          ],
          "rows": [
            [
              "Mitti ka gamla (Terracotta)",
              "Yes (microscopic clay pores)",
              "Stays several degrees cooler via evaporation",
              "Heavier to lift; cracks if dropped on tiles"
            ],
            [
              "Black / Fiber Plastic",
              "Zero wall airflow",
              "Heats rapidly on direct sun floors",
              "Cheap & light, yet traps soggy water at bottom"
            ],
            [
              "Glazed Ceramic",
              "Virtually sealed",
              "Slow heat gain; poor drainage if hole is tiny",
              "Best indoors by sunny windows, expensive outdoors"
            ]
          ]
        },
        "bulletPoints": [
          "On windy upper-floor balconies, heavy clay stops tall rose and bougainvillea pots from tipping over.",
          "In clay walls, roots naturally branch inward instead of spinning endlessly around smooth plastic walls.",
          "Reserve lightweight plastic or decorative ceramic bowls strictly for shaded indoor shelves."
        ]
      },
      {
        "heading": "That chalky white crust on clay pots is good news",
        "paragraphs": [
          "If your area gets hard borewell water, you will notice pale chalky rings drying on the outside of a terracotta gamla after two or three months. Many homeowners scrub it off thinking it is mold.",
          "Most of the time that is dissolved calcium and fertilizer salts getting pulled *out* through the porous walls away from the center rootball. In sealed plastic pots, those leftover salts sit trapped inside the soil and burn leaf margins brown. Whenever old pots look too chalky, scrub the outer shell once with equal parts white vinegar and water."
        ]
      },
      {
        "heading": "Don't skip overnight soaking on new clay gamlas",
        "paragraphs": [
          "Never plant straight into a bone-dry pot brought home from the kiln. Drop new clay pots into a large tub of clean water overnight. Watching and hearing tiny bubbles fizz out means empty clay pores are filling up safely. Drain for ten minutes the next morning, drop a couple of broken clay shards over the bottom hole so mud doesn't clog drainage, and pot your plant with zero shock."
        ]
      }
    ],
    "content": [
      "Black plastic tubs sitting alone on sunlit terrace tiles bake tender root hairs even when watered every day.",
      "Porous terracotta gamlas pull excess moisture and borewell water salts safely outward through clay walls while cooling the rootball.",
      "Soak brand-new clay pots overnight before potting so dry earthenware doesn't pull water out of fresh saplings."
    ]
  },
  {
    "id": "5",
    "title": "Pinching Yellow Genda & Staking Dahlias for Fuller Winter Blooms",
    "excerpt": "Give up your very first marigold bud to triple your winter flowers, support top-heavy Dahlia stems early, and store tubers safely when April heat hits.",
    "author": "Ramesh Patel",
    "authorRole": "Greenhouse & Propagation Head",
    "date": "October 27, 2026",
    "readTime": "6 min read",
    "category": "Seasonal Flowers",
    "image": "/images/green-vatika/flowering/Yellow_Marigold_Genda_Rs45.webp",
    "tags": [
      "marigold care",
      "genda pinching",
      "dahlia care",
      "winter garden",
      "tuber storage"
    ],
    "relatedPlantIds": [
      "yellow-marigold-genda",
      "dahlia-magenta-bloom",
      "petunia-pink-bloom",
      "naurang-gaillardia-blanket-flower"
    ],
    "tableOfContents": [
      "Two winter favorites with opposite pruning rules",
      "Why pinching off the first Genda top shoot works",
      "Bamboo staking and bud selection on Dahlias",
      "Saving Dahlia tubers after April heat arrives"
    ],
    "sections": [
      {
        "heading": "Two winter favorites with opposite pruning rules",
        "paragraphs": [
          "Yellow African Marigold (Genda) and hybrid Dinnerplate Dahlias sit next to each other across almost every winter balcony, yet pruning them the same way ruins half the show. Marigold rewards hard early pinching for dozens of flowers, while exhibition-size Dahlias ask for removing side buds instead."
        ],
        "table": {
          "caption": "Winter flower routine at a glance",
          "headers": [
            "Focus",
            "Yellow Marigold (Genda)",
            "Dinnerplate Dahlia"
          ],
          "rows": [
            [
              "Botanical name",
              "Tagetes erecta",
              "Dahlia pinnata"
            ],
            [
              "Sun exposure",
              "6+ hrs bright open sun",
              "5-6 hrs sun (avoid heavy wind gusts)"
            ],
            [
              "Pruning goal",
              "Pinch top tip early for 25-35 smaller blooms",
              "Snap tiny side buds so central flower grows huge"
            ],
            [
              "Bamboo stick needed?",
              "Usually sturdy enough in 8-inch pot",
              "Yes (hollow heavy stem snaps without support)"
            ],
            [
              "Companion perk",
              "Strong root scent helps keep nematodes away from roses",
              "Needs more space & airflow to avoid white mildew"
            ]
          ]
        }
      },
      {
        "heading": "Why pinching off the first Genda top shoot works",
        "paragraphs": [
          "Left alone, a young Marigold plant funnels almost everything into one straight central stick holding one nice flower on top and bare stems underneath. When the sapling reaches roughly 6 inches with four or five pairs of side leaves, pluck cleanly off the top half-inch tip with clean fingernails.",
          "It feels painful for two days. Within ten days, four to six fresh side stems shoot out from lower leaf joints, turning the skinny stick into a dense rounded green bush loaded with golden pom-poms. Also keep picking brown dried flowers off cleanly instead of letting dry seed heads drain the bush."
        ]
      },
      {
        "heading": "Bamboo staking and bud selection on Dahlias",
        "paragraphs": [
          "Dahlia branches look thick, yet inside they are hollow. One damp morning flower filled with winter dew weighs enough to bend and snap the main cane right at soil level. Push a slim bamboo stick two inches off to the side of the rootball while potting, since poking sticks blindly later can puncture fleshy tubers underground. Tie loosely in a figure-8 loop with soft cotton string or jute twine.",
          "Look closely when flower clusters appear at branch ends: you will spot one main central bud flanked by two small peas on either side. Pinch the two side peas out cleanly if you want broad 6-to-8 inch magenta blooms rather than crowded smaller flowers."
        ]
      },
      {
        "heading": "Saving Dahlia tubers after April heat arrives",
        "paragraphs": [
          "When hot April afternoons yellow off Dahlia leaves, stop dumping water and don't throw the soil out. Cut dried stalks two inches above soil, gently brush soil off the swollen potato-like tubers with bare fingers (don't nick the top crown neck), dust lightly with turmeric or neem powder, wrap loosely in old newspaper, and tuck them inside a dry shaded shelf till cool October weather returns."
        ],
        "callout": "Keep one Genda pot near your Gulab and tomato planters: natural compounds released by marigold roots help suppress soil nematodes all winter."
      }
    ],
    "content": [
      "Pinch off a young Yellow Marigold's center tip around 6 inches tall to break upright growth and get 25-30 golden flowers on a bushy mound.",
      "Insert bamboo support sticks early when potting Dahlias and snip pea-sized side buds to boost main flower diameter.",
      "Save swollen Dahlia tubers wrapped in dry newspaper over summer to replant cleanly next October."
    ]
  },
  {
    "id": "6",
    "title": "Mogara, Chandani & Cream Gudhal: Growing Daily Puja Flowers at Home",
    "excerpt": "Why nursery Mogara arrives green between flower cycles, clearing sticky white mealybugs off Cream Gudhal stems, and effortless Chandani care.",
    "author": "Rajkumar Patel",
    "authorRole": "Founder, Green Vatika Nursery",
    "date": "November 24, 2026",
    "readTime": "6 min read",
    "category": "Flowering Care",
    "image": "/images/green-vatika/flowering/Mogara_Arabian_Jasmine_Rs70.webp",
    "tags": [
      "mogara jasmine",
      "chandani plant",
      "gudhal hibiscus",
      "puja flowers India",
      "mealybug control"
    ],
    "relatedPlantIds": [
      "mogara-arabian-jasmine",
      "chandani-crepe-jasmine",
      "gudhal-cream-hibiscus",
      "handcrafted-terracotta-planter"
    ],
    "tableOfContents": [
      "Why Mogara needs pruning between flower waves",
      "Sun & water balance across puja shrubs",
      "Clearing ants and white mealybugs off Cream Gudhal",
      "Chandani: the fuss-free morning bloomer"
    ],
    "sections": [
      {
        "heading": "Why Mogara needs pruning between flower waves",
        "paragraphs": [
          "Mogara (Jasminum sambac) rarely carries flowers continuously the way seasonal winter petunias do. It pushes big scented bursts across spring, summer, and monsoon on fresh green shoots, rests briefly, then blooms again. If your ₹70 sapling arrives tall and leafy between waves, give it 5+ hours of bright direct sun and pinch or trim older woody tips lightly.",
          "Whenever Mogara finishes a heavy blooming wave in late summer or February, cut soft stems back by a third, scratch up the top soil gently with a small khurpi, and feed a spoon of sun-dried crushed banana peel powder along with aged vermicompost. New green shoots carry tight rows of white jasmine buds within three weeks."
        ]
      },
      {
        "heading": "Sun & water balance across puja shrubs",
        "paragraphs": [
          "If your family picks fresh flowers every morning, placing all three pots along the sunniest edge of a terrace or porch keeps steady variety without running to the market every day."
        ],
        "table": {
          "caption": "Morning puja shrubs side by side",
          "headers": [
            "Plant",
            "Sun Needed",
            "Typical Flowering Window",
            "Main Maintenance Check"
          ],
          "rows": [
            [
              "Mogara Jasmine (₹70)",
              "5-6 hrs open sun",
              "March to October waves",
              "Light pruning after each flush; hates deep shade"
            ],
            [
              "Chandani (₹60)",
              "4-6 hrs sun/bright light",
              "Nearly continuous warm months",
              "Deep water when top soil dries; repot every 12-18 mos"
            ],
            [
              "Cream Red-Center Gudhal (₹70)",
              "5-6 hrs full sun",
              "Year-round (peak warm & rains)",
              "Check tender tips early for white cottony mealybugs"
            ]
          ]
        }
      },
      {
        "heading": "Clearing ants and white mealybugs off Cream Gudhal",
        "paragraphs": [
          "Hibiscus growers notice one annoyance faster than anything else: ants marching up flower buds, followed by sticky white cottony patches under new leaves. Those are mealybugs, and ants carry them up stems because they feed on their sweet sap.",
          "Skip harsh smelly chemical pesticides right outside kitchen doors. Blast visible white clusters off first using a strong water spray bottle, then mist diluted cold-pressed neem oil mixed with a few drops of mild liquid dish soap underneath stems once a week for three weeks. Keep excess ants out of the soil base with a pinch of turmeric around the rim."
        ],
        "bulletPoints": [
          "Chop clean ripe banana peels into tiny pieces, dry them crisp in afternoon sun, and mix one spoon monthly into Mogara and Gudhal soil.",
          "Avoid moving a blooming Gudhal pot into dark indoor halls, because buds drop within 48 hours without direct daylight."
        ]
      },
      {
        "heading": "Chandani: the fuss-free morning bloomer",
        "paragraphs": [
          "Out of all our shrubs, Chandani (Tabernaemontana) gives beginners the easiest win. Glossy dark leaves stay tidy year-round, new pinwheel white flowers keep opening quietly through high summer humidity, and it rarely drops buds even if you skip watering once by mistake."
        ]
      }
    ],
    "content": [
      "Mogara blooms in energetic waves exclusively on fresh shoots, so prune spent tips after each flush and give 5+ hours of bright sunlight.",
      "Watch for ants climbing Cream Gudhal stems early; wash cottony mealybugs off with firm water spray and diluted neem oil with mild soap.",
      "Pair Mogara and Gudhal with hardy glossy Chandani for reliable daily puja blossoms without heavy daily fuss."
    ]
  },
  {
    "id": "7",
    "title": "Aparajita & Krishna Kamal: Best Flowering Climbers for Balcony Grills",
    "excerpt": "How to stop scorching iron railings from frying young vine tips, keeping Krishna Kamal buds intact in dry wind, and picking blue Aparajita flowers before noon.",
    "author": "Ramesh Patel",
    "authorRole": "Greenhouse & Propagation Head",
    "date": "November 28, 2026",
    "readTime": "6 min read",
    "category": "Outdoor Gardening",
    "image": "/images/green-vatika/flowering/Aparajita_Blue_Pea_Rs50.webp",
    "tags": [
      "aparajita vine",
      "krishna kamal",
      "passion flower",
      "balcony climbers",
      "neeli chai"
    ],
    "relatedPlantIds": [
      "aparajita-blue-pea",
      "krishna-kamal-passionflower",
      "bougainvillea-magenta",
      "handcrafted-terracotta-planter"
    ],
    "tableOfContents": [
      "Why hot iron grills burn young climbing tips",
      "Guiding Aparajita vs Krishna Kamal stems",
      "Picking Aparajita pods and flowers",
      "Keeping Passiflora buds from dropping in dry winds"
    ],
    "sections": [
      {
        "heading": "Why hot iron grills burn young climbing tips",
        "paragraphs": [
          "Black painted steel balcony grills look made for climbing vines until mid-April hits. Touch that iron bar around 1 PM and it feels hot enough to cook roti. Soft curling tendrils from a newly potted ₹50 Aparajita or Krishna Kamal touch hot metal and crisp brown overnight.",
          "Start every young vine on a simple bamboo cane stuck deep in the pot, or tie rough jute suthli (coconut coir twine) vertically from the pot rim up toward ceiling hooks. Twine stays cool in sunlight and gives tiny curling tendrils easy grip without burning."
        ]
      },
      {
        "heading": "Guiding Aparajita vs Krishna Kamal stems",
        "paragraphs": [
          "Aparajita (Clitoria ternatea) stays slender, twines quickly up thin ropes, and handles narrow apartment spaces easily. Krishna Kamal (Passiflora incarnata) grows much heavier woody runners with distinctive deeply three-lobed palmate leaves and coiled spring-like tendrils, so give its roots at least a 10-to-12 inch pot once established."
        ],
        "bulletPoints": [
          "Twine stems gently anti-clockwise along support sticks rather than forcing stiff woody stems flat.",
          "Pinch off long stray tips around 4 feet tall if you want dense lower greenery rather than one bald bare stem at eye level."
        ]
      },
      {
        "heading": "Picking Aparajita pods and flowers",
        "paragraphs": [
          "Many home growers leave pretty green bean-like pods hanging all over Aparajita because they look harmless. Those flat seed pods pull almost all floral energy away from fresh buds. Unless you specifically want seeds, snap green pods off weekly and watch royal blue blooms double.",
          "Bonus tip at home: pluck fresh clean double-petal flowers mid-morning, rinse lightly, drop four or five blooms in hot water for five minutes for natural indigo herbal tea (*neeli chai*). Add two drops of lime juice and watch the blue turn bright purple instantly."
        ]
      },
      {
        "heading": "Keeping Passiflora buds from dropping in dry winds",
        "paragraphs": [
          "Krishna Kamal loves sun, yet dry hot loo wind across open 4th-floor terraces dries tight flower buds shut before they open. Tuck the pot near a corner wall that breaks heavy dry wind while still catching 5 hours of sunlight, and water deeply twice or thrice a week so damp soil steadies humidity around the vine."
        ],
        "callout": "Don't worry if Krishna Kamal drops occasional single yellow leaves right near the soil base while upper three-lobed leaves stay deep green; that is normal lower shade shed."
      }
    ],
    "content": [
      "Start Aparajita and Krishna Kamal vines on bamboo stakes or coconut twine instead of bare black iron grills that scorch tender shoots in summer sun.",
      "Snap flat green seed pods off Aparajita regularly so new blue butterfly pea flowers keep appearing without slowing down.",
      "Shield Krishna Kamal from fierce dry wind blasts while keeping at least 5 hours of bright daylight."
    ]
  },
  {
    "id": "8",
    "title": "Budget Sun Champions: Caring for Naurang Gaillardia, Jatropha & Petunia",
    "excerpt": "You don't need ₹500 rare hybrids for non-stop color. Care notes for three tough ₹40-₹80 nursery performers, plus the watering mistake that ruins Petunias.",
    "author": "Kavita Verma",
    "authorRole": "Plant Health & Soil Nutrition Specialist",
    "date": "December 1, 2026",
    "readTime": "5 min read",
    "category": "Seasonal Flowers",
    "image": "/images/green-vatika/flowering/Naurang_Gaillardia_Rs40.webp",
    "tags": [
      "naurang gaillardia",
      "jatropha plant",
      "petunia care",
      "budget plants",
      "full sun flowers"
    ],
    "relatedPlantIds": [
      "naurang-gaillardia-blanket-flower",
      "jatropha-coral-plant",
      "petunia-pink-bloom",
      "yellow-marigold-genda"
    ],
    "tableOfContents": [
      "Why ₹40–₹80 plants often outlast showy imports",
      "Comparing Gaillardia, Jatropha and Petunia side by side",
      "Fixing the watering mistake that melts Petunias",
      "Keeping Jatropha neat and heavy with red clusters"
    ],
    "sections": [
      {
        "heading": "Why ₹40–₹80 plants often outlast showy imports",
        "paragraphs": [
          "Walk through our beds in Narsinghpur and you notice something quickly: modest local favorites cost a fraction of greenhouse imports and work twice as hard. Naurang Gaillardia (₹40), Petunia (₹45), and Spicy Jatropha (₹80) give months of fiery red, salmon pink, and crimson color on plain balconies with zero fuss."
        ]
      },
      {
        "heading": "Comparing Gaillardia, Jatropha and Petunia side by side",
        "paragraphs": [
          "Even though all three like bright light, Petunia is a soft-stemmed cooler-month feeder while Gaillardia and Jatropha act almost carefree once settled."
        ],
        "table": {
          "caption": "Care differences across budget sun bloomers",
          "headers": [
            "Variety",
            "Habit",
            "Watering Needs",
            "Quick Care Rule"
          ],
          "rows": [
            [
              "Naurang Gaillardia (₹40)",
              "Bushy drought-hardy rosette",
              "Wait till topsoil dries",
              "Cut spent dark seed heads right above side leaves"
            ],
            [
              "Jatropha Coral Bush (₹80)",
              "Woody tropical evergreen",
              "Low once established",
              "Prune long stray whips after monsoon for dense blooms"
            ],
            [
              "Pink Trumpet Petunia (₹45)",
              "Spreading soft trailers",
              "Moderate at soil base",
              "Pinch faded blooms completely behind green base"
            ]
          ]
        }
      },
      {
        "heading": "Fixing the watering mistake that melts Petunias",
        "paragraphs": [
          "Petunia leaves feel slightly sticky and hairy. Pour water overhead from a mug onto soggy leaves and stems collapse right at the crown within days. Gently lift trailing shoots slightly and pour water directly into the soil edge instead.",
          "Equally important: when a pink trumpet flower shrivels, don't pull only the dry petals out like tissue paper; pinch behind the tiny green swollen base below the flower so no round green seed pod forms. Do that once every Sunday with morning chai and a ₹45 pot covers the entire rim with twenty blooms."
        ]
      },
      {
        "heading": "Keeping Jatropha neat and heavy with red clusters",
        "paragraphs": [
          "Jatropha integerrima keeps pushing small bright scarlet star clusters almost year-round, and butterflies practically live around it in summer. Just keep one practical note in mind: breaking a stem releases slightly sticky milky sap, so keep Jatropha pots away from curious toddlers or chewing pets and wash hands if you prune it."
        ]
      }
    ],
    "content": [
      "Naurang Gaillardia (₹40), Pink Petunia (₹45), and Spicy Jatropha (₹80) deliver months of bright outdoor blooms without delicate greenhouse fussing.",
      "Water Petunias carefully below the sticky foliage and snap off complete fading flowers behind the green calyx base.",
      "Deadhead Naurang Gaillardia regularly and trim Jatropha whips post-monsoon for tidy branching clusters."
    ]
  }
];
