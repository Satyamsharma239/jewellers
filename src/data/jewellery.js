export const SHOWROOM_INFO = {
  name: 'Akshat Jewellers',
  complex: 'Amarnath Katra',
  road: 'Azamgarh Road, Pandeypur',
  locality: 'Sikraul, Varanasi',
  pin: '221002',
  state: 'Uttar Pradesh',
  landmark: 'Opposite Canara Bank ATM, near Pandeypur Chauraha',
  hours: 'Tue - Sun: 11:00 AM to 8:30 PM',
  mondayNote: 'Monday: Open by prior bridal appointment',
  phoneDisplay: '+91 93357 41363',
  phoneHref: 'tel:+919335741363',
  whatsappHref: 'https://wa.me/919335741363',
  email: 'info@akshatjewellers.in',
  mapsUrl: 'https://maps.google.com/?q=Amarnath+Katra+Azamgarh+Road+Pandeypur+Varanasi',
};

export const CATEGORIES = [
  { id: 'all', label: 'All Jewellery' },
  { id: 'bridal', label: 'Bridal Sets' },
  { id: 'kundan', label: 'Kundan & Polki' },
  { id: 'bangles', label: 'Bangles & Kadas' },
  { id: 'earrings', label: 'Earrings & Jhumkas' },
  { id: 'diamond', label: '18K Diamonds' },
  { id: 'silver', label: '999 Silver & Puja' },
];

export const CATEGORY_TILES = [
  {
    id: 'bridal',
    title: 'Bridal Necklace Sets',
    sub: '22K 916 HUID',
    image: '/images/green-velvet-haar.jpg',
  },
  {
    id: 'kundan',
    title: 'Kundan & Polki',
    sub: 'Jadau & Meenakari',
    image: '/images/emerald-kundan-set.jpg',
  },
  {
    id: 'bangles',
    title: 'Gold Bangles & Kadas',
    sub: 'Sizes 2.2 to 2.8',
    image: '/images/gold-bangles.jpg',
  },
  {
    id: 'earrings',
    title: 'Jhumkas & Earrings',
    sub: 'Lightweight & Bridal',
    image: '/images/jhumka-earrings.jpg',
  },
  {
    id: 'diamond',
    title: '18K Diamond Jewellery',
    sub: 'IGI Certified',
    image: '/images/diamond-ring.jpg',
  },
  {
    id: 'silver',
    title: '999 Silver Puja Items',
    sub: 'Thalis, Kalash & Coins',
    image: '/images/silver-puja.jpg',
  },
];

export const PIECES = [
  {
    slug: 'bridal-gold-choker-rani-haar-set',
    code: 'AJ-101',
    name: '22K Bridal Choker & Rani Haar Set',
    category: 'bridal',
    categoryLabel: 'Bridal Sets',
    purity: '22K 916 HUID',
    weightRange: '68g - 92g (Set)',
    finish: 'Antique Gold with Ruby-Tone Stones',
    availability: 'In Stock (Custom Weight in 14 Days)',
    image: '/images/green-velvet-haar.jpg',
    secondaryImage: '/images/bridal-trousseau.jpg',
    shortNote:
      'Complete bridal necklace set with choker, layered rani haar, and matching jhumkas in 22K hallmarked gold.',
    craftsmanship:
      'Made with soft silk dori and smooth back links so it sits comfortably over a Banarasi saree without catching threads. Stone weight is weighed and deducted before calculating gold value.',
    estimator: {
      rateKey: 'gold22k',
      rateLabel: '22K Varanasi Rate (₹/g)',
      makingPerGram: 880,
      stoneFlat: 4500,
      builds: [
        { label: '58g Lighter Set', grams: 58 },
        { label: '74g Standard Set', grams: 74 },
        { label: '92g Heavy Bridal Set', grams: 92 },
      ],
    },
    details: [
      { label: 'Purity', value: '22K (916 BIS Hallmarked)' },
      { label: 'Weight Options', value: '58g to 92g (Made to order in lighter/heavier weights)' },
      { label: 'Set Includes', value: 'Choker, Layered Haar & Matching Jhumkas' },
      { label: 'Back Closure', value: 'Adjustable silk dori or gold chain' },
    ],
  },
  {
    slug: 'kundan-polki-emerald-choker',
    code: 'AJ-102',
    name: 'Kundan Polki Choker with Emerald Drops',
    category: 'kundan',
    categoryLabel: 'Kundan & Polki',
    purity: '22K Gold Base',
    weightRange: '34g - 48g Net Gold',
    finish: 'Jadau Setting with Meenakari Back',
    availability: 'Available in Showroom',
    image: '/images/emerald-kundan-set.jpg',
    secondaryImage: '/images/kundan-polki.jpg',
    shortNote:
      'Traditional Polki choker set in 22K gold with green emerald-toned drops, pearl edging, and enameled back.',
    craftsmanship:
      'Polki, emerald beads, and lac weights are shown separately from the net 22K gold weight on your bill. Smooth meenakari backing keeps the necklace comfortable on the skin.',
    estimator: {
      rateKey: 'gold22k',
      rateLabel: '22K Varanasi Rate (₹/g)',
      makingPerGram: 1150,
      stoneFlat: 38500,
      builds: [
        { label: '34g Compact Choker', grams: 34 },
        { label: '40g Standard Choker', grams: 40 },
        { label: '48g Wide Choker', grams: 48 },
      ],
    },
    details: [
      { label: 'Base Gold', value: '22K (916) + 24K Kundan Foil' },
      { label: 'Billing Method', value: 'Stone & lac weight deducted before gold calculation' },
      { label: 'Stones & Drops', value: 'Uncut Polki, green beads & seed pearls' },
      { label: 'Availability', value: 'Ready to try at Amarnath Katra showroom' },
    ],
  },
  {
    slug: '22k-hand-carved-floral-kadas',
    code: 'AJ-103',
    name: '22K Hand-Carved Gold Kadas (Pair)',
    category: 'bangles',
    categoryLabel: 'Bangles & Kadas',
    purity: '22K 916 HUID',
    weightRange: '24g - 38g (Pair)',
    finish: 'Bright Yellow Gold with Nakshi Engraving',
    availability: 'Sizes 2.2, 2.4, 2.6 Ready',
    image: '/images/gold-bangles.jpg',
    secondaryImage: '/images/green-salon-table.jpg',
    shortNote:
      'Solid 22K yellow gold kadas with traditional floral carving and sturdy screw-lock clasps.',
    craftsmanship:
      'Built thick enough to resist bending during daily or festive wear. Fitted with a smooth threaded screw pin for easy opening and secure locking.',
    estimator: {
      rateKey: 'gold22k',
      rateLabel: '22K Varanasi Rate (₹/g)',
      makingPerGram: 850,
      stoneFlat: 0,
      builds: [
        { label: '24g Pair', grams: 24 },
        { label: '30g Standard Pair', grams: 30 },
        { label: '38g Heavy Pair', grams: 38 },
      ],
    },
    details: [
      { label: 'Purity', value: '22K (916 BIS Hallmarked)' },
      { label: 'Lock Type', value: 'Threaded screw-pin clasp' },
      { label: 'Sizes Available', value: '2.2, 2.4, 2.6, 2.8 (Custom size in 7 days)' },
      { label: 'Finish', value: 'Traditional yellow gold polish' },
    ],
  },
  {
    slug: 'antique-temple-gold-jhumkas',
    code: 'AJ-104',
    name: '22K Antique Temple Gold Jhumkas',
    category: 'earrings',
    categoryLabel: 'Earrings & Jhumkas',
    purity: '22K 916 HUID',
    weightRange: '11g - 16g (Pair)',
    finish: 'Matte Antique Gold with Pearl Drops',
    availability: 'Available in Showroom',
    image: '/images/jhumka-earrings.jpg',
    secondaryImage: '/images/green-velvet-haar.jpg',
    shortNote:
      'Lightweight filigree bell jhumkas finished with small pearl drops and wide comfort screw backs.',
    craftsmanship:
      'Balanced weight distribution at the ear stud ensures the jhumkas sit upright without pulling the earlobe during long functions.',
    estimator: {
      rateKey: 'gold22k',
      rateLabel: '22K Varanasi Rate (₹/g)',
      makingPerGram: 920,
      stoneFlat: 1200,
      builds: [
        { label: '11g Pair (Light)', grams: 11 },
        { label: '13.5g Pair (Standard)', grams: 13.5 },
        { label: '16g Pair (Festive)', grams: 16 },
      ],
    },
    details: [
      { label: 'Purity', value: '22K (916 BIS Hallmarked)' },
      { label: 'Weight Range', value: '11g to 16g per pair' },
      { label: 'Back Screw', value: 'Wide South-style comfort screw' },
      { label: 'Detailing', value: 'Seed pearl cluster fringes' },
    ],
  },
  {
    slug: '18k-solitaire-ring-mangalsutra',
    code: 'AJ-105',
    name: '18K Solitaire Ring & Diamond Mangalsutra',
    category: 'diamond',
    categoryLabel: '18K Diamonds',
    purity: '18K 750 HUID · IGI',
    weightRange: '0.35 ct - 0.80 ct',
    finish: '18K Yellow Gold · EF-VVS Diamonds',
    availability: 'Available with IGI Certificate',
    image: '/images/diamond-ring.jpg',
    secondaryImage: '/images/green-salon-table.jpg',
    shortNote:
      'Natural IGI-certified diamond engagement ring and a short black-bead mangalsutra designed for everyday wear.',
    craftsmanship:
      'Set in strong 18K gold prongs with full diamond weight deducted from gold weight. Every diamond set includes an independent IGI lab certificate.',
    estimator: {
      rateKey: 'gold18k',
      rateLabel: '18K Varanasi Rate (₹/g)',
      makingPerGram: 1250,
      stoneFlat: 54000,
      builds: [
        { label: '6g + 0.35ct', grams: 6 },
        { label: '7.8g + 0.55ct', grams: 7.8 },
        { label: '9.5g + 0.80ct', grams: 9.5 },
      ],
    },
    details: [
      { label: 'Gold Purity', value: '18K (750 BIS Hallmarked)' },
      { label: 'Diamond Quality', value: 'Natural EF Colour, VVS Clarity' },
      { label: 'Lab Report', value: 'Sealed IGI Certificate included' },
      { label: 'Mangalsutra Length', value: '16 inch or 18 inch' },
    ],
  },
  {
    slug: '999-pure-silver-puja-thali-set',
    code: 'AJ-106',
    name: '999 Pure Silver Puja Thali & Kalash Set',
    category: 'silver',
    categoryLabel: '999 Silver & Puja',
    purity: '999 Pure Silver',
    weightRange: '350g - 650g (Set)',
    finish: 'Hand-Embossed Floral Border',
    availability: 'Ready in Velvet Gift Box',
    image: '/images/silver-puja.jpg',
    secondaryImage: '/images/silver-puja.jpg',
    shortNote:
      'Complete 999 silver puja thali with kalash, diya, ghanti, and katoris for weddings, Griha Pravesh, and gifting.',
    craftsmanship:
      'Made from 999 fine silver sheet with sturdy rolled edges and traditional embossed lotus work. Comes packed in a dark green velvet presentation box.',
    estimator: {
      rateKey: 'silver999',
      rateLabel: '999 Silver Rate (₹/g)',
      makingPerGram: 28,
      stoneFlat: 0,
      builds: [
        { label: '350g Starter Set', grams: 350 },
        { label: '500g Standard Set', grams: 500 },
        { label: '650g Wedding Set', grams: 650 },
      ],
    },
    details: [
      { label: 'Silver Purity', value: '999 Fine Silver' },
      { label: 'Set Items', value: 'Thali, Kalash, Diya, Bell & 2 Katoris' },
      { label: 'Packaging', value: 'Green velvet keepsake box included' },
      { label: 'Ideal For', value: 'Weddings, Griha Pravesh & Dhanteras' },
    ],
  },
  {
    slug: 'bridal-kundan-collar-chandbali-set',
    code: 'AJ-107',
    name: 'Kundan Bridal Collar with Green Drops',
    category: 'kundan',
    categoryLabel: 'Kundan & Polki',
    purity: '22K Gold Base',
    weightRange: '42g - 58g Net Gold',
    finish: 'Hand-Set Kundan & Enamel',
    availability: 'Made to Order (12 Days)',
    image: '/images/kundan-polki.jpg',
    secondaryImage: '/images/emerald-kundan-set.jpg',
    shortNote:
      'Broad wedding collar with uncut stones, emerald-green drops, and pearl clusters crafted for reception wear.',
    craftsmanship:
      'Flexible link construction lets the collar curve neatly around the neck without sticking out at the sides.',
    estimator: {
      rateKey: 'gold22k',
      rateLabel: '22K Varanasi Rate (₹/g)',
      makingPerGram: 1120,
      stoneFlat: 32000,
      builds: [
        { label: '42g Net Gold', grams: 42 },
        { label: '50g Net Gold', grams: 50 },
        { label: '58g Heavy Collar', grams: 58 },
      ],
    },
    details: [
      { label: 'Base Gold', value: '22K Gold Base' },
      { label: 'Net Gold Weight', value: '42g to 58g' },
      { label: 'Order Time', value: '12 working days' },
      { label: 'Customization', value: 'Stone drop colours can be matched to saree' },
    ],
  },
  {
    slug: 'traditional-22k-wedding-necklace-set',
    code: 'AJ-108',
    name: 'Traditional 22K Gold Wedding Necklace Set',
    category: 'bridal',
    categoryLabel: 'Bridal Sets',
    purity: '22K 916 HUID',
    weightRange: '88g - 130g (Suite)',
    finish: 'Classic Yellow Gold & Ruby Accents',
    availability: 'In Store & Custom Orders',
    image: '/images/hero-bridal.jpg',
    secondaryImage: '/images/bridal-trousseau.jpg',
    shortNote:
      'Full wedding necklace suite combining a choker, three-strand matarmala haar, and matching jhumkas.',
    craftsmanship:
      'Crafted as a matching wedding set so the gold tone, bead spacing, and ruby highlights match cleanly across every piece.',
    estimator: {
      rateKey: 'gold22k',
      rateLabel: '22K Varanasi Rate (₹/g)',
      makingPerGram: 890,
      stoneFlat: 8500,
      builds: [
        { label: '88g Complete Set', grams: 88 },
        { label: '108g Standard Set', grams: 108 },
        { label: '130g Heavy Set', grams: 130 },
      ],
    },
    details: [
      { label: 'Purity', value: '22K (916 BIS Hallmarked)' },
      { label: 'Pieces Included', value: 'Choker, 3-Strand Haar & Jhumkas' },
      { label: 'Weight Options', value: '88g to 130g' },
      { label: 'Old Gold Exchange', value: '100% value on verified 916 gold' },
    ],
  },
  {
    slug: 'daily-22k-bangles-mangalsutra-set',
    code: 'AJ-109',
    name: 'Daily-Wear 22K Bangles & Mangalsutra Set',
    category: 'bangles',
    categoryLabel: 'Bangles & Kadas',
    purity: '22K 916 HUID',
    weightRange: '30g - 46g (Combo)',
    finish: 'Satin & Diamond-Cut Gold',
    availability: 'Available in Showroom',
    image: '/images/green-salon-table.jpg',
    secondaryImage: '/images/gold-bangles.jpg',
    shortNote:
      'Practical daily-wear combination of two strong 22K gold kadas and a lightweight black-bead mangalsutra.',
    craftsmanship:
      'Double-walled bangle profile engineered for everyday office and household wear without easy denting.',
    estimator: {
      rateKey: 'gold22k',
      rateLabel: '22K Varanasi Rate (₹/g)',
      makingPerGram: 840,
      stoneFlat: 0,
      builds: [
        { label: '30g Light Combo', grams: 30 },
        { label: '38g Standard Combo', grams: 38 },
        { label: '46g Heavy Combo', grams: 46 },
      ],
    },
    details: [
      { label: 'Purity', value: '22K (916 BIS Hallmarked)' },
      { label: 'Includes', value: '2 Gold Kadas + 1 Daily Mangalsutra' },
      { label: 'Bangle Sizes', value: '2.2 to 2.8 available' },
      { label: 'Aftercare', value: 'Free ultrasonic cleaning at showroom' },
    ],
  },
];

export function getPieceRate(piece, rates) {
  const key = piece?.estimator?.rateKey || 'gold22k';
  return Number(rates?.[key]) || 0;
}

function formatCompactInr(amount) {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  return `₹${Math.round(amount / 1000) * 1000 > 0 ? (Math.round(amount / 1000) * 1000).toLocaleString('en-IN') : amount.toLocaleString('en-IN')}`;
}

export function formatApproxPriceRange(piece, rates) {
  const rate = getPieceRate(piece, rates);
  const builds = piece?.estimator?.builds || [];
  if (!rate || builds.length === 0) return '';

  const calcTotal = (grams) => {
    const subtotal =
      grams * rate + grams * piece.estimator.makingPerGram + piece.estimator.stoneFlat;
    return Math.round(subtotal * 1.03);
  };

  const low = calcTotal(builds[0].grams);
  const high = calcTotal(builds[builds.length - 1].grams);
  return `Approx. ${formatCompactInr(low)} - ${formatCompactInr(high)}`;
}
