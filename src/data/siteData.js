import { WORLD_COUNTRIES } from './countries';

export const COMPANY_INFO = {
  brandName: 'WhiteFiber',
  tagline: 'SUSTAINABLE LIVING',
  email: 'export@whitefiber.in',
  plantEmail: 'sales@whitefiber.in',
  hqPhone: '+91 97279 74535',
  hqPhoneRaw: '919727974535',
  hqPhones: [
    { display: '+91 97279 74535', raw: '919727974535' },
    { display: '+91 83206 80480', raw: '918320680480' },
    { display: '+91 94085 26743', raw: '919408526743' },
  ],
  plantPhone: '+91 99790 27910',
  plantPhoneRaw: '919979027910',
  hqAddress: 'Shop No. 34, Titanium Plaza, 8A-NH, At. Lalpar, Morbi, Gujarat 363642, India',
  plantAddress: '8A-NH, At. Lalpar, Morbi, Gujarat 363642, India',
  fscCode: 'FSC® C209630',
  nearestPorts: 'Mundra Port & Pipavav Port, Gujarat',
};

export const HERO_METRICS = [
  { value: '10+', label: 'Export Product Lines', detail: 'Tableware, cups, bags & tissue lines' },
  { value: '50+', label: 'Global B2B Partners', detail: 'Distributors, QSRs & retail chains' },
  { value: '10+', label: 'Exporting Countries', detail: 'Across 6 continents worldwide' },
  { value: '3+', label: 'Eco Certifications', detail: 'FSC® C209630, EN 13432 & BPI' },
];

export const CERTIFICATIONS = [
  {
    code: 'FSC® C209630',
    title: 'Forest Stewardship Council',
    description: 'Verified responsible pulp & virgin kraft fiber sourcing for paper bags and tissue lines.',
  },
  {
    code: 'EN 13432',
    title: 'European Compostability Standard',
    description: 'Certified biodegradation within 60–90 days in commercial composting environments.',
  },
  {
    code: 'BPI Compliant',
    title: 'Biodegradable Products Institute',
    description: 'Meets North American compostable foodservice safety and PFAS-free packaging standards.',
  },
];

export const PRODUCT_CATEGORIES = [
  {
    id: 'bagasse',
    name: 'Sugarcane Bagasse Tableware',
    shortName: 'Bagasse Tableware',
    badge: '60–90 Day Compostable',
    headline: '100% Compostable Foodservice & Takeaway Tableware',
    summary:
      'Molded from reclaimed sugarcane pulp fibers—rigid, grease-resistant, and engineered for hot meals, cold salads, and high-volume delivery.',
    image: '/images/bagasse/bagasse-assortment.jpg',
    imageWidth: 1600,
    imageHeight: 1200,
    imageAlt:
      'Sugarcane bagasse biodegradable plates, meal trays, bowls, and hinged clamshell containers by WhiteFiber',
    images: [
      {
        src: '/images/bagasse/bagasse-assortment.jpg',
        width: 1600,
        height: 1200,
        label: 'Complete Tableware Lineup',
        alt: 'Complete assortment of sugarcane bagasse plates, compartment trays, bowls, and hinged clamshells on warm studio backdrop',
      },
      {
        src: '/images/bagasse/bagasse-clamshell.jpg',
        width: 1600,
        height: 1200,
        label: 'Hinged Clamshell Box',
        alt: 'Open square hinged sugarcane bagasse clamshell takeaway container with fluted walls and dual locking tabs',
      },
      {
        src: '/images/bagasse/bagasse-3cp-tray.jpg',
        width: 1600,
        height: 1200,
        label: '3-Compartment Meal Tray',
        alt: 'Rigid 3-compartment molded sugarcane bagasse meal tray engineered for hot thalis, rice combos, and curries',
      },
      {
        src: '/images/bagasse/bagasse-oval-plate.jpg',
        width: 1600,
        height: 1200,
        label: 'Oval Banquet Plate',
        alt: 'Heavy-duty oval sugarcane bagasse serving plate with smooth rolled rim for catering and buffet service',
      },
      {
        src: '/images/bagasse/bagasse-bowl.jpg',
        width: 1600,
        height: 1200,
        label: 'Deep Soup & Salad Bowl',
        alt: 'Deep round molded sugarcane bagasse bowl with textured exterior grip for hot soups, curries, and grain bowls',
      },
      {
        src: '/images/bagasse/bagasse-3cp-round-plate.jpg',
        width: 1600,
        height: 1200,
        label: '3-Compartment Round Plate',
        alt: 'Three-compartment round molded sugarcane bagasse dinner plate with raised divider ridges',
      },
      {
        src: '/images/bagasse/bagasse-4cp-round-plate.jpg',
        width: 1600,
        height: 1200,
        label: '4-Compartment Thali Plate',
        alt: 'Four-compartment round molded sugarcane bagasse meal plate with embossed biodegradable marking',
      },
      {
        src: '/images/bagasse/bagasse-smooth-clamshell.jpg',
        width: 1600,
        height: 1200,
        label: 'Smooth Square Clamshell Box',
        alt: 'Open smooth-wall square hinged sugarcane bagasse clamshell burger and meal box',
      },
      {
        src: '/images/bagasse/bagasse-3cp-clamshell.jpg',
        width: 1600,
        height: 1200,
        label: '3-Compartment Hinged Clamshell',
        alt: 'Three-compartment hinged sugarcane bagasse takeaway box keeping entrees and sides separated',
      },
      {
        src: '/images/bagasse/bagasse-rect-clamshell.jpg',
        width: 1600,
        height: 1200,
        label: 'Rectangular Clamshell Container',
        alt: 'Open rectangular fluted sugarcane bagasse clamshell takeaway container with dual locking tabs',
      },
      {
        src: '/images/bagasse/bagasse-round-bowl.jpg',
        width: 1600,
        height: 1200,
        label: 'Wide Round Meal Bowl',
        alt: 'Wide molded sugarcane bagasse salad and noodle bowl with rolled lip',
      },
      {
        src: '/images/bagasse/bagasse-deep-bowl.jpg',
        width: 1600,
        height: 1200,
        label: 'Deep Portion Bowl',
        alt: 'Deep-profile round molded sugarcane bagasse serving bowl with textured exterior wall',
      },
      {
        src: '/images/bagasse/bagasse-square-bowl.jpg',
        width: 1600,
        height: 1200,
        label: 'Square Delicatessen Bowl',
        alt: 'Square molded sugarcane bagasse takeaway bowl with wide rim for deli sides and cold prep meals',
      },
    ],
    items: ['Round & Square Plates (6"–12")', '3- & 5-Compartment Meal Trays', 'Soup & Salad Bowls (8–32 oz)', 'Hinged Clamshell Containers'],
    highlights: [
      'Compostable within 60–90 days',
      'Microwave & freezer safe (-20°C to 220°C)',
      'Oil, water & cut resistant',
      'Food-grade & tree-free fiber',
    ],
    specs: [
      { label: 'Raw Material', value: '100% Sugarcane Bagasse Pulp' },
      { label: 'Compliance', value: 'EN 13432 & BPI Grade' },
      { label: 'Customization', value: 'Custom Embossing & Sleeve Branding' },
      { label: 'Export MOQ', value: '1 × 20ft FCL (Mixed SKUs Available)' },
    ],
  },
  {
    id: 'cups',
    name: 'Biodegradable Paper Cups',
    shortName: 'Paper Cups',
    badge: 'Plastic-Free (No PE/PLA)',
    headline: 'Aqueous-Coated Plastic-Free Hot & Cold Cups',
    summary:
      'Leak-proof beverage cups crafted without conventional PE or PLA plastic linings—helping cafes, airlines, and QSR chains eliminate single-use plastics.',
    image: '/images/product-cups.jpg',
    imageWidth: 1024,
    imageHeight: 1024,
    imageAlt:
      'Plastic-free aqueous-coated single wall, double wall, and ripple paper cups with fiber lids by WhiteFiber',
    images: [
      {
        src: '/images/product-cups.jpg',
        width: 1024,
        height: 1024,
        label: 'Aqueous-Coated Cup Lineup',
        alt: 'Plastic-free aqueous-coated single wall, double wall, and ripple paper cups with fiber lids by WhiteFiber',
      },
      {
        src: '/images/cups/cups-printed-lineup.jpg',
        width: 1600,
        height: 1200,
        label: 'Custom Printed Cafe & Dessert Line',
        alt: 'Custom OEM printed paper coffee cups and dessert ice cream tubs displayed on a wooden cafe counter',
      },
      {
        src: '/images/cups/cups-ripple-kraft.jpg',
        width: 1600,
        height: 1200,
        label: 'Ripple Wall Kraft Hot Cups',
        alt: 'Stacked corrugated ripple-wall natural kraft heat-shield paper cups for hot beverages',
      },
      {
        src: '/images/cups/cups-kraft-flatlay.jpg',
        width: 1600,
        height: 1200,
        label: 'Single & Double Wall Kraft Cups',
        alt: 'Unbleached kraft paperboard hot and cold beverage cups with tight rolled rims',
      },
      {
        src: '/images/cups/cups-custom-studio.jpg',
        width: 1600,
        height: 1200,
        label: 'Full-Wrap Custom OEM Branding',
        alt: 'Full-color custom flexo and CMYK printed cold-pressed juice and coffee shop paper cups',
      },
      {
        src: '/images/cups/cups-red-pair.jpg',
        width: 1600,
        height: 1200,
        label: 'Solid Color Branded Paper Cups',
        alt: 'Vibrant matte red food-grade paper cups with smooth rolled white rim on warm studio backdrop',
      },
      {
        src: '/images/cups/cups-white-single.jpg',
        width: 1600,
        height: 1200,
        label: 'Classic Matte White Cup',
        alt: 'Minimalist blank white aqueous-barrier paperboard cup ready for custom embossing or sleeve branding',
      },
    ],
    items: ['Single Wall Cups (4 oz – 16 oz)', 'Double Wall Insulated Cups', 'Ripple Wall Heat-Shield Cups', 'Matching Fiber & Pulp Lids'],
    highlights: [
      'Zero PE or PLA plastic lining',
      'Leak-proof water-based barrier',
      'High-definition custom CMYK/flexo print',
      'Compatible with hot & cold beverages',
    ],
    specs: [
      { label: 'Paperboard GSM', value: '190 – 350 GSM Food-Grade Board' },
      { label: 'Barrier Coating', value: 'Plastic-Free Aqueous Dispersion' },
      { label: 'OEM Printing', value: 'Up to 6-Color Custom Brand Print' },
      { label: 'Export MOQ', value: '50,000 Cups / Size or Mixed Container' },
    ],
  },
  {
    id: 'bags',
    name: 'Virgin & Kraft Paper Bags',
    shortName: 'Paper Bags',
    badge: 'FSC® C209630 Fiber',
    headline: 'Heavy-Duty Retail, Grocery & Takeaway Kraft Bags',
    summary:
      'High-tensile kraft carrier bags engineered for supermarket chains, apparel brands, pharmacies, and food delivery fleets requiring crisp logo printability.',
    image: '/images/product-bags.jpg',
    imageWidth: 1024,
    imageHeight: 1024,
    imageAlt:
      'FSC C209630 certified virgin and recycled kraft carrier paper bags with flat and twisted handles',
    images: [
      {
        src: '/images/product-bags.jpg',
        width: 1024,
        height: 1024,
        label: 'Kraft & Virgin Carrier Bags',
        alt: 'FSC C209630 certified virgin and recycled kraft carrier paper bags with flat and twisted handles',
      },
      {
        src: '/images/bags/bags-kraft-trio.jpg',
        width: 1600,
        height: 1200,
        label: 'Twisted Handle Kraft Trio',
        alt: 'Three graduated sizes of heavy-duty natural brown twisted-handle kraft paper shopping bags',
      },
      {
        src: '/images/bags/bags-kraft-sizes.jpg',
        width: 1600,
        height: 1200,
        label: 'Multi-Size Retail Carrier Range',
        alt: 'Assorted export sizes of natural virgin and recycled kraft paper bags with twisted rope handles',
      },
      {
        src: '/images/bags/bags-white-twisted.jpg',
        width: 1600,
        height: 1200,
        label: 'Bleached White Twisted Handle Bags',
        alt: 'Three crisp bleached white kraft retail carrier bags with matching white twisted handles',
      },
      {
        src: '/images/bags/bags-flat-handle.jpg',
        width: 1600,
        height: 1200,
        label: 'Flat-Handle Wide Takeout Bags',
        alt: 'Wide-gusset natural kraft takeaway carrier bags with reinforced flat folded paper handles',
      },
      {
        src: '/images/bags/bags-grocery-lineup.jpg',
        width: 1600,
        height: 1200,
        label: 'Grocery, Bakery & Food Delivery Lineup',
        alt: 'Square-bottom SOS kraft grocery bags, baguette pouches, and grease-resistant bakery snack bags',
      },
      {
        src: '/images/bags/bags-bakery-sos.jpg',
        width: 1600,
        height: 1200,
        label: 'SOS Bakery & Dry Food Pouches',
        alt: 'Unbleached kraft pinch-bottom bread bags, folded coffee pouches, and sealed bakery bags',
      },
      {
        src: '/images/bags/bags-lifestyle-kraft.jpg',
        width: 1600,
        height: 1200,
        label: 'Retail Boutique & Parcel Bags',
        alt: 'Heavyweight virgin kraft shopping bag paired with folded parcel takeaway bag on wood table',
      },
      {
        src: '/images/bags/bags-geometric-kraft.jpg',
        width: 1600,
        height: 1200,
        label: 'Custom Geometric Kraft Print',
        alt: 'Wide-format natural kraft carrier bag featuring multi-color geometric flexo custom branding',
      },
      {
        src: '/images/bags/bags-printed-takeout.jpg',
        width: 1600,
        height: 1200,
        label: 'Custom QSR Takeout Bags',
        alt: 'Custom-printed square-bottom kraft food delivery bags with bold restaurant typography',
      },
      {
        src: '/images/bags/bags-triangle-print.jpg',
        width: 1600,
        height: 1200,
        label: 'All-Over Boutique Print Bag',
        alt: 'Bleached white carrier bag with high-contrast black triangle pattern and black gussets',
      },
      {
        src: '/images/bags/bags-festive-print.jpg',
        width: 1600,
        height: 1200,
        label: 'Seasonal & Gift Kraft Series',
        alt: 'Custom seasonal multi-color printed kraft paper gift bags with twisted cord handles',
      },
    ],
    items: ['Flat Handle Carrier Bags', 'Twisted Handle Retail Bags', 'Square-Bottom (SOS) Takeout Bags', 'Die-Cut & Bakery Pouches'],
    highlights: [
      'Virgin & recycled kraft fiber options',
      'High tear & load strength',
      'Custom sizes & edge-to-edge printing',
      '100% recyclable & curbside ready',
    ],
    specs: [
      { label: 'Paper Weight', value: '80 – 160 GSM Natural / Bleached Kraft' },
      { label: 'Handle Styles', value: 'Twisted Rope, Flat Folded, Gusseted' },
      { label: 'OEM Printing', value: 'Pantone / Flexo Custom Logo Print' },
      { label: 'Export MOQ', value: '25,000 Bags / Size or Mixed FCL' },
    ],
  },
  {
    id: 'tissues',
    name: 'Tissue Paper Products',
    shortName: 'Tissue Paper',
    badge: 'Chlorine-Free & Soft',
    headline: 'Hygienic Hospitality, Retail & Corporate Tissue Lines',
    summary:
      'Ultra-soft, absorbent, and chlorine-free tissue essentials manufactured for hotels, restaurants, hospitals, supermarkets, and private-label distributors.',
    image: '/images/product-tissues.jpg',
    imageWidth: 1200,
    imageHeight: 896,
    imageAlt:
      'Hospitality tissue lineup including facial tissue box and soft pack, 2-ply and 3-ply toilet rolls, kraft cocktail and white dinner napkins, and jumbo kitchen dispenser rolls on a sunlit oak counter',
    images: [
      {
        src: '/images/product-tissues.jpg',
        width: 1200,
        height: 896,
        label: 'Hospitality Tissue Range',
        alt: 'Hospitality tissue lineup including facial tissue box and soft pack, 2-ply and 3-ply toilet rolls, kraft cocktail and white dinner napkins, and jumbo kitchen dispenser rolls on a sunlit oak counter',
      },
      {
        src: '/images/tissues/tissue-kitchen-towels.jpg',
        width: 1600,
        height: 1200,
        label: 'Embossed Kitchen Towel Rolls',
        alt: 'Diamond-embossed 2-ply absorbent kitchen paper towel rolls and folded sheets on warm studio table',
      },
      {
        src: '/images/tissues/tissue-cube-box.jpg',
        width: 1600,
        height: 1200,
        label: 'Facial Tissue Cube Dispenser',
        alt: 'Clean unbranded white facial tissue cube box ready for custom private-label hotel and corporate printing',
      },
      {
        src: '/images/tissues/tissue-jumbo-kitchen.jpg',
        width: 1600,
        height: 1200,
        label: 'Virgin Pulp Perforated Towel Rolls',
        alt: 'Four soft perforated and embossed paper towel rolls stacked on a warm studio backdrop',
      },
      {
        src: '/images/tissues/tissue-embossed-macro.jpg',
        width: 1600,
        height: 1200,
        label: 'Quilted Softness & Emboss Detail',
        alt: 'Close-up of quilted multi-ply embossed toilet tissue texture manufactured with elemental chlorine-free pulp',
      },
      {
        src: '/images/tissues/tissue-salon-rolls.jpg',
        width: 1600,
        height: 1200,
        label: 'Spa, Salon & Hospitality Rolls',
        alt: 'Heavyweight virgin tissue jumbo roll and soft blush spa rolls arranged in a hospitality setting',
      },
      {
        src: '/images/tissues/tissue-sage-wrap.jpg',
        width: 1600,
        height: 1200,
        label: 'Plastic-Free Paper-Wrapped Packs',
        alt: 'Recyclable paper-wrapped soft facial tissue pack styled on natural sage linen cloth with botanical leaves',
      },
      {
        src: '/images/tissues/tissue-hand-roll.jpg',
        width: 1600,
        height: 1200,
        label: '2-Ply & 3-Ply Toilet Tissue Rolls',
        alt: 'Single soft perforated 2-ply bathroom tissue roll held in hand against a warm studio background',
      },
      {
        src: '/images/tissues/tissue-zigzag-rolls.jpg',
        width: 1600,
        height: 1200,
        label: 'High-Yield Multi-Roll Packs',
        alt: 'Unrolled crisp white multi-ply tissue strip framed by bathroom rolls on a WhiteFiber forest-green surface',
      },
      {
        src: '/images/tissues/tissue-soft-hand.jpg',
        width: 1600,
        height: 1200,
        label: 'Gentle Skin-Safe Facial & Napkin Tissue',
        alt: 'Hands holding soft folded chlorine-free tissue paper demonstrating gentle skin-contact finish',
      },
      {
        src: '/images/tissues/tissue-hygiene-wipe.jpg',
        width: 1600,
        height: 1200,
        label: 'Wet-Strength Hygiene Wipes & Napkins',
        alt: 'Using a high wet-strength folded disposable paper towel over a retail shopping cart handle',
      },
      {
        src: '/images/tissues/tissue-bulk-rolls.jpg',
        width: 1600,
        height: 1200,
        label: 'Commercial & Institutional Supply',
        alt: 'Stacked bulk multi-packs of embossed hygienic tissue rolls ready for commercial procurement',
      },
    ],
    items: ['Facial Tissue Boxes & Soft Packs', '2-Ply & 3-Ply Toilet Rolls', 'Cocktail & Dinner Paper Napkins', 'Jumbo Kitchen & Dispenser Rolls'],
    highlights: [
      '100% virgin & recycled pulp options',
      'Elemental Chlorine-Free (ECF)',
      'Gentle on skin & high absorbency',
      'Private-label retail box design',
    ],
    specs: [
      { label: 'Ply & GSM', value: '1-Ply to 3-Ply (14 – 22 GSM/Ply)' },
      { label: 'Brightness', value: 'Natural Off-White & 85%+ Ultra White' },
      { label: 'OEM Packaging', value: 'Custom Printed Boxes, Poly & Kraft Wraps' },
      { label: 'Export MOQ', value: '1 × 20ft or 40ft HQ Container' },
    ],
  },
];

export const OEM_STEPS = [
  {
    step: '01',
    title: 'Spec & Target Market Match',
    description: 'Share your product SKUs, target country regulations, and volume. We match GSM, barrier type, and certifications.',
  },
  {
    step: '02',
    title: 'Physical Sample Dispatch',
    description: 'Receive a curated sample kit from Morbi to verify strength, heat resistance, print clarity, and food-contact feel.',
  },
  {
    step: '03',
    title: 'Custom OEM Artwork & Tooling',
    description: 'Our prepress team prepares dielines and custom flexo/offset branding with private-label carton markings.',
  },
  {
    step: '04',
    title: 'QC Inspection & Port Loading',
    description: 'Batch hygiene testing, moisture-protected export palletization, and FOB/CIF dispatch via Mundra or Pipavav.',
  },
];

export const WHY_PILLARS = [
  {
    title: 'Plastic-Free Compliance',
    description: 'Designed to pass strict single-use plastic bans in Europe, UK, North America, Australia, and the Middle East.',
  },
  {
    title: 'Manufacturing & OEM Supply Backbone',
    description: 'Combines dedicated Morbi manufacturing lines with streamlined sea-freight logistics, export documentation, and OEM private-label execution.',
  },
  {
    title: 'End-to-End Quality Control',
    description: 'Dedicated quality management covering raw pulp sourcing, hygiene assurance, GSM consistency, and drop-tested cartons.',
  },
  {
    title: 'Mixed-SKU Container Consolidation',
    description: 'Combine bagasse tableware, cups, kraft bags, and tissues in a single 20ft or 40ft HQ container to optimize working capital.',
  },
];

export const EXPORT_REGIONS = [
  {
    id: 'north-america',
    name: 'USA & North America',
    terms: 'FOB / CIF Los Angeles, Savannah, Newark, Houston',
    focus: 'PFAS-free BPI-grade sugarcane bagasse clamshells, meal trays & custom kraft takeout bags.',
    buyers: 'US Foodservice Distributors, QSR Chains, Meal Prep Brands',
  },
  {
    id: 'europe',
    name: 'Europe & UK',
    terms: 'FOB / CIF Rotterdam, Felixstowe, Hamburg, Antwerp',
    focus: 'EU SUP Directive compliant plastic-free aqueous cups, EN 13432 bagasse & FSC® kraft bags.',
    buyers: 'European Supermarket Chains, Eco Wholesalers, Cafe Groups',
  },
  {
    id: 'middle-east',
    name: 'Middle East (GCC)',
    terms: 'FOB / CIF Jebel Ali, Dammam, Jeddah, Doha, Muscat',
    focus: 'UAE & GCC plastic-ban compliant tableware, hospitality tissue rolls, cups & delivery bags.',
    buyers: 'GCC Hospitality Groups, Catering Fleets, Hypermarkets',
  },
  {
    id: 'asia-pacific',
    name: 'Southeast Asia',
    terms: 'FOB / CIF Singapore, Port Klang, Bangkok',
    focus: 'Cost-competitive mixed-SKU container loads with fast 10–14 day sea transit.',
    buyers: 'Cafe Franchises, Retail Packaging Importers',
  },
  {
    id: 'australia',
    name: 'Australia & NZ',
    terms: 'FOB / CIF Sydney, Melbourne, Brisbane',
    focus: 'Plastic-ban compliant aqueous-coated cups & compostable bagasse plates/bowls.',
    buyers: 'Hospitality Wholesalers, Eco Retail Distributors',
  },
  {
    id: 'africa',
    name: 'Africa',
    terms: 'FOB / CIF Mombasa, Durban, Lagos, Dar es Salaam',
    focus: 'Durable kraft retail bags, hygiene tissue lines & bulk catering disposables.',
    buyers: 'FMCG Distributors, Supermarket Importers',
  },
];

export { WORLD_COUNTRIES };

export const COUNTRY_CODES = WORLD_COUNTRIES.map((country) => ({
  iso: country.iso,
  name: country.name,
  code: country.dialCode,
  label: `${country.name} (${country.dialCode})`,
}));

export const FAQS = [
  {
    q: 'Can we consolidate multiple product categories in one container?',
    a: 'Yes. Importers frequently mix sugarcane bagasse tableware, plastic-free paper cups, kraft bags, and tissue boxes inside one 20ft or 40ft HQ container from our Morbi facility.',
  },
  {
    q: 'Are your paper cups truly free of PE and PLA plastic linings?',
    a: 'Yes. Our biodegradable paper cups use a water-based aqueous barrier dispersion instead of polyethylene (PE) or PLA plastic, ensuring easier recycling and plastic-ban compliance.',
  },
  {
    q: 'What are typical production lead times and shipping terms?',
    a: 'Standard unprinted stock orders ship within 12–18 days, while custom-printed OEM containers take 20–28 days after artwork approval. We quote FOB Mundra/Pipavav as well as CIF to your destination port.',
  },
  {
    q: 'Do you ship physical sample kits before container orders?',
    a: 'Yes. Qualified B2B buyers, distributors, and brand teams can request a curated sample kit via courier to inspect GSM weight, food-contact rigidity, and print finish.',
  },
];
