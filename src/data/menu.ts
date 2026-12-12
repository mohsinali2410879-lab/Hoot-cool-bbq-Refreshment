export type CategoryId =
  | 'tikka-boti'
  | 'seekh-kabab'
  | 'chicken-pieces'
  | 'fish-special'
  | 'snacks-fried'
  | 'tea-drinks';

export interface MenuCategory {
  id: CategoryId;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export interface MenuItem {
  id: string;
  categoryId: CategoryId;
  name: string;
  portion: string;
  description: string;
  pricePkr: number;
  highlight?: string;
}

export interface DeliveryArea {
  id: string;
  name: string;
  distanceKm: number;
  withinRange: boolean;
  etaMinutes: string;
  note: string;
}

export const RESTAURANT_INFO = {
  brandShort: 'Hot Cool BBQ',
  brandFull: 'HOT COOL BBQ AND REFRESHMENTS & FISH',
  address: 'Shop 13, 14, 15, Babu Plaza, Dhok Awan, near Imtiaz Mall, DHA Phase 2, Islamabad',
  phoneDisplay: '0302-5846170',
  phoneRaw: '03025846170',
  telHref: 'tel:+923025846170',
  whatsappBase: 'https://wa.me/923025846170',
  deliveryRadiusKm: 2,
  heroImage: '/src/assets/images/hero_bbq_grill_1797100850932.jpg',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'tikka-boti',
    title: 'Tikka aur Boti',
    subtitle: 'Live Charcoal Grill',
    description: 'Marinated overnight in traditional spices, yogurt, and raw papaya, roasted slow over glowing coals.',
    image: '/src/assets/images/cat_tikka_boti_1797100852638.jpg',
    imageAlt: 'Pakistani Chicken Tikka, Kalmi Tikka, and creamy Malai Boti served on slate with mint raita',
  },
  {
    id: 'seekh-kabab',
    title: 'Seekh Kabab',
    subtitle: 'Hand-Minced Skewers',
    description: 'Juicy minced skewers seared on flat iron sigri coals and served hot with green chutney and onion rings.',
    image: '/src/assets/images/cat_seekh_kabab_1797100852344.jpg',
    imageAlt: 'Reshmi, Chicken, and Beef Seekh Kabab skewers with charcoal grill marks and green chutney',
  },
  {
    id: 'chicken-pieces',
    title: 'Chicken Pieces',
    subtitle: 'Cuts & Grill Specials',
    description: 'Freshly grilled single cuts and classic street-style delicacies prepared crisp and smoky to order.',
  },
  {
    id: 'fish-special',
    title: 'Fish Special',
    subtitle: 'Winter & Evening Favorite',
    description: 'Fresh river fish coated in Lahori ajwain-besan masala or char-grilled with lemon and tamarind sauce.',
    image: '/src/assets/images/cat_fish_special_1797100852854.jpg',
    imageAlt: 'Fried Fish, spiced Grill Fish fillet, and crispy Fish Pakora bites with tamarind chutney',
  },
  {
    id: 'snacks-fried',
    title: 'Snacks aur Fried Items',
    subtitle: 'Crispy Street Favorites',
    description: 'Golden-fried samosas, pakora platters, naan pakora, and crunchy chicken bites fried fresh in clean oil.',
    image: '/src/assets/images/cat_snacks_fried_1797100851837.jpg',
    imageAlt: 'Crispy Samosas, Naan Pakora, Anda Pakora, Chicken Pakora, and golden Fries platter',
  },
  {
    id: 'tea-drinks',
    title: 'Tea aur Drinks',
    subtitle: 'Hot Chai & Chilled Drinks',
    description: 'Slow-simmered doodh patti, aromatic cardamom green tea, and ice-cold refreshments to pair with your meal.',
    image: '/src/assets/images/cat_chai_drinks_1797100853335.jpg',
    imageAlt: 'Steaming Pakistani Doodh Patti Chai, cardamom Green Tea, and chilled cold drinks',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Tikka aur Boti
  {
    id: 'chicken-tikka',
    categoryId: 'tikka-boti',
    name: 'Chicken Tikka',
    portion: 'Quarter Piece',
    description: 'Classic smoky char-grilled chicken quarter with red chili, cumin, lemon juice, and mint raita.',
    pricePkr: 420,
    highlight: 'Signature Grill',
  },
  {
    id: 'kalmi-tikka',
    categoryId: 'tikka-boti',
    name: 'Kalmi Tikka',
    portion: '4 Pieces',
    description: 'Tender spiced chicken drumsticks marinated in yogurt and roasted garlic, finished over hot coals.',
    pricePkr: 480,
  },
  {
    id: 'malai-boti',
    categoryId: 'tikka-boti',
    name: 'Malai Boti',
    portion: '10 Pieces Plate',
    description: 'Velvety boneless chicken cubes marinated in fresh cream, white pepper, green chili, and cheese.',
    pricePkr: 620,
    highlight: 'Best Seller',
  },

  // Seekh Kabab
  {
    id: 'reshmi-seekh-kabab',
    categoryId: 'seekh-kabab',
    name: 'Reshmi Seekh Kabab',
    portion: '4 Skewers',
    description: 'Silky mild-spiced chicken mince skewers blended with cream, coriander, and roasted cumin.',
    pricePkr: 520,
    highlight: 'Mild & Creamy',
  },
  {
    id: 'chicken-seekh-kabab',
    categoryId: 'seekh-kabab',
    name: 'Chicken Seekh Kabab',
    portion: '4 Skewers',
    description: 'Savory hand-minced chicken kababs spiced with green chilies, ginger, and fresh herbs.',
    pricePkr: 480,
  },
  {
    id: 'beef-seekh-kabab',
    categoryId: 'seekh-kabab',
    name: 'Beef Seekh Kabab',
    portion: '4 Skewers',
    description: 'Rich charcoal-seared beef mince kababs with crushed coriander, garam masala, and smoky char.',
    pricePkr: 560,
    highlight: 'Traditional',
  },

  // Chicken Pieces
  {
    id: 'chicken-leg-piece',
    categoryId: 'chicken-pieces',
    name: 'Chicken Leg Piece',
    portion: '1 Piece',
    description: 'Juicy drumstick and thigh quarter rubbed with signature BBQ masala and grilled over embers.',
    pricePkr: 400,
  },
  {
    id: 'chicken-chest-piece',
    categoryId: 'chicken-pieces',
    name: 'Chest Piece',
    portion: '1 Piece',
    description: 'Meaty breast cut marinated in tangy yogurt and spices, char-grilled juicy without drying out.',
    pricePkr: 440,
  },
  {
    id: 'chicken-wings',
    categoryId: 'chicken-pieces',
    name: 'Wings',
    portion: '6 Pieces',
    description: 'Crisp-edged charcoal grilled chicken wings glazed with spicy lemon-garlic basting.',
    pricePkr: 380,
    highlight: 'Quick Bite',
  },
  {
    id: 'chicken-domchi',
    categoryId: 'chicken-pieces',
    name: 'Domchi',
    portion: 'Full Plate',
    description: 'Traditional street-style skewered domchi grilled crisp over live coals with chaat masala.',
    pricePkr: 320,
  },
  {
    id: 'chicken-potta',
    categoryId: 'chicken-pieces',
    name: 'Potta',
    portion: 'Full Plate',
    description: 'Tender spiced chicken gizzards seared on charcoal skewers with black pepper and lemon.',
    pricePkr: 300,
  },
  {
    id: 'chicken-kaleji',
    categoryId: 'chicken-pieces',
    name: 'Kaleji',
    portion: 'Full Plate',
    description: 'Soft charcoal-grilled chicken liver tossed with crushed chili, cumin, and fresh coriander.',
    pricePkr: 300,
    highlight: 'Fresh Daily',
  },

  // Fish Special
  {
    id: 'grill-fish',
    categoryId: 'fish-special',
    name: 'Grill Fish',
    portion: '500g Serving',
    description: 'Fresh boneless fillet marinated in garlic, ajwain, and crushed red pepper, grilled over coals.',
    pricePkr: 1150,
    highlight: 'Chef Special',
  },
  {
    id: 'fried-fish',
    categoryId: 'fish-special',
    name: 'Fried Fish',
    portion: '500g Serving',
    description: 'Crispy golden Lahori-style fried fish crusted with gram flour, carom seeds, and imli dip.',
    pricePkr: 1100,
    highlight: 'Crispy Favorite',
  },
  {
    id: 'fish-pakora',
    categoryId: 'fish-special',
    name: 'Fish Pakora',
    portion: '250g Plate',
    description: 'Bite-sized tender fish pieces dipped in spiced besan batter and fried golden crisp.',
    pricePkr: 600,
  },

  // Snacks aur Fried Items
  {
    id: 'samosa',
    categoryId: 'snacks-fried',
    name: 'Samosa',
    portion: '2 Pieces',
    description: 'Flaky, golden pastry triangles stuffed with spiced potato, green peas, and roasted cumin.',
    pricePkr: 120,
  },
  {
    id: 'chicken-samosa',
    categoryId: 'snacks-fried',
    name: 'Chicken Samosa',
    portion: '2 Pieces',
    description: 'Crisp savory pastry filled with shredded spiced chicken, onions, and fresh coriander.',
    pricePkr: 160,
    highlight: 'Popular Snack',
  },
  {
    id: 'pakora',
    categoryId: 'snacks-fried',
    name: 'Pakora',
    portion: '250g Plate',
    description: 'Classic mixed vegetable and potato fritters in seasoned besan batter with mint chutney.',
    pricePkr: 200,
  },
  {
    id: 'naan-pakora',
    categoryId: 'snacks-fried',
    name: 'Naan Pakora',
    portion: 'Full Naan Cut',
    description: 'Whole tandoori naan coated in spiced potato-besan batter, deep fried golden and sliced hot.',
    pricePkr: 180,
  },
  {
    id: 'fries',
    categoryId: 'snacks-fried',
    name: 'Fries',
    portion: 'Regular Box',
    description: 'Hand-cut crispy golden potato fries dusted with house chaat masala and served with ketchup.',
    pricePkr: 220,
  },
  {
    id: 'chicken-pakora',
    categoryId: 'snacks-fried',
    name: 'Chicken Pakora',
    portion: '250g Plate',
    description: 'Juicy marinated chicken bites fried in a crisp spiced gram-flour crust.',
    pricePkr: 420,
    highlight: 'Crispy Favorite',
  },
  {
    id: 'fried-chicken-pieces',
    categoryId: 'snacks-fried',
    name: 'Fried Chicken Pieces',
    portion: '2 Pieces',
    description: 'Crunchy golden seasoned fried chicken pieces served hot with garlic mayo and fries.',
    pricePkr: 460,
  },
  {
    id: 'anda-pakora',
    categoryId: 'snacks-fried',
    name: 'Anda Pakora',
    portion: '2 Pieces',
    description: 'Boiled eggs halved, coated in zesty spiced gram-flour batter, and fried crisp.',
    pricePkr: 160,
  },

  // Tea aur Drinks
  {
    id: 'chai',
    categoryId: 'tea-drinks',
    name: 'Chai',
    portion: '1 Cup',
    description: 'Strong, freshly brewed Pakistani tea balanced with milk and fragrant black tea leaves.',
    pricePkr: 100,
  },
  {
    id: 'doodh-patti',
    categoryId: 'tea-drinks',
    name: 'Doodh Patti',
    portion: '1 Cup',
    description: 'Rich slow-simmered full-cream milk tea brewed without water and topped with crushed cardamom.',
    pricePkr: 130,
    highlight: 'House Favorite',
  },
  {
    id: 'green-tea',
    categoryId: 'tea-drinks',
    name: 'Green Tea',
    portion: '1 Cup',
    description: 'Soothing Peshawari-style kahwa infused with green cardamom and a squeeze of fresh lemon.',
    pricePkr: 100,
  },
  {
    id: 'cold-drinks',
    categoryId: 'tea-drinks',
    name: 'Cold Drinks',
    portion: 'Chilled Bottle / Can',
    description: 'Ice-cold assorted carbonated sodas and lemon-lime drinks served fresh from the chiller.',
    pricePkr: 120,
  },
];

export const DELIVERY_AREAS: DeliveryArea[] = [
  {
    id: 'babu-plaza-dhok-awan',
    name: 'Babu Plaza & Dhok Awan',
    distanceKm: 0.2,
    withinRange: true,
    etaMinutes: '15–20 mins',
    note: 'Direct dispatch from Shop 13, 14, 15. Free doorstep delivery.',
  },
  {
    id: 'imtiaz-mall-front',
    name: 'Imtiaz Mall & GT Road Frontage',
    distanceKm: 0.4,
    withinRange: true,
    etaMinutes: '15–25 mins',
    note: 'Walking-distance commercial zone. Hot delivery in insulated packs.',
  },
  {
    id: 'dha-2-sector-a-b',
    name: 'DHA Phase 2 — Sector A & B',
    distanceKm: 1.1,
    withinRange: true,
    etaMinutes: '20–30 mins',
    note: 'Covered within our 2 km home delivery circle. Cash on Delivery available.',
  },
  {
    id: 'dha-2-sector-c-d',
    name: 'DHA Phase 2 — Sector C, D & Gate 1',
    distanceKm: 1.5,
    withinRange: true,
    etaMinutes: '25–35 mins',
    note: 'Covered within our 2 km home delivery circle. Free delivery on orders Rs. 500+.',
  },
  {
    id: 'dha-2-sector-e-f',
    name: 'DHA Phase 2 — Sector E, F & Central Park',
    distanceKm: 1.9,
    withinRange: true,
    etaMinutes: '25–35 mins',
    note: 'Near the 2 km boundary — covered for fresh evening & dinner delivery.',
  },
  {
    id: 'giga-mall-lignum',
    name: 'Giga Mall & Lignum Tower Side',
    distanceKm: 1.8,
    withinRange: true,
    etaMinutes: '25–35 mins',
    note: 'Within 2 km range via Main GT Road. Rider calls on arrival at gate.',
  },
  {
    id: 'outside-range',
    name: 'Beyond 2 km (Bahria Phase 7 / Gulberg / Far Sectors)',
    distanceKm: 3.5,
    withinRange: false,
    etaMinutes: 'Takeaway / Self-Pickup',
    note: 'Outside our 2 km rider radius. Call 03025846170 to pre-order for quick pickup at Babu Plaza.',
  },
];
