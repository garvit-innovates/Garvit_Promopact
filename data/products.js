/**
 * Central product catalogue data for POONAM INDUSTRIES.
 *
 * Easily add, update, or extend product entries from this single file.
 * All 6 dynamic routes under /products/[slug] read directly from here.
 *
 * Truthfulness notice:
 * - Product categories and referenced model examples correspond to public
 *   Poonam Industries catalog information.
 * - Unverified technical measurements (wall thickness, polymer grade code,
 *   part numbers, exact packaging quantities) are clearly marked as editable
 *   placeholders until official datasheets are supplied.
 */

export const PRODUCT_CATEGORIES = [
  "All",
  "Body Fairings",
  "Protection & Fenders",
  "Body Panels",
  "Lighting Systems",
];

export const PRODUCTS = [
  {
    slug: "headlight-visors",
    name: "Headlight Visors",
    shortName: "Visors",
    category: "Body Fairings",
    skuPlaceholder: "PI-VSR-SERIES",
    image: "/images/product-visors.jpg",
    imageAlt:
      "Illustrative studio render of a glossy black painted motorcycle headlight visor fairing",
    imageNote: "Illustrative visual — final finish varies by model",
    gallery: [
      { src: "/images/product-visors.jpg", alt: "Headlight visor studio view", caption: "Primary Studio View (Illustrative)" },
      { src: "/images/hero-manufacturing.jpg", alt: "Injection molding workflow", caption: "Injection Molding Process" },
      { src: "/images/manufacturing-paintshop.jpg", alt: "Dedicated PU paint shop finishing", caption: "PU Surface Finishing" },
      { src: "/images/manufacturing-qc.jpg", alt: "Quality inspection bench", caption: "Stage-Wise Quality Inspection" },
    ],
    tagline:
      "Aerodynamic front fairing visors engineered to shield headlight assemblies from dust, water, and road debris.",
    description:
      "Precision injection-molded plastic headlight visors finished in our dedicated PU paint shop. Designed for dependable fitment around the headlamp and instrument cluster on popular commuter motorcycles and scooters, balancing protective coverage with crisp painted aesthetics.",
    highlights: [
      "Molded to protect front lighting assemblies against dust, splashes, and debris",
      "Finished in dedicated polyurethane (PU) paint shop for consistent gloss",
      "Designed for aftermarket alignment with factory mounting points",
      "Multi-stage visual inspection covering surface finish and edge trimming",
    ],
    applications: [
      "Two-wheeler aftermarket replacement & restoration",
      "Commuter motorcycle front fairing protection",
      "Bulk distributor & workshop spare-parts inventory",
      "Export spare-parts supply programmes",
    ],
    specifications: [
      { label: "Product Family", value: "Two-Wheeler Headlight Visor", verified: true },
      { label: "Manufacturing Process", value: "Injection Molding + PU Painting", verified: true },
      { label: "Surface Finish", value: "PU Painted (Gloss / Colour-Matched Options)", verified: true },
      { label: "Base Polymer Grade", value: "Available on enquiry", verified: false },
      { label: "Nominal Wall Thickness", value: "Model-specific · datasheet on request", verified: false },
      { label: "Colour & Graphic Variants", value: "Shade card shared on enquiry", verified: false },
      { label: "Carton Packing / MOQ", value: "Confirmed per order volume", verified: false },
    ],
    compatibleModels: [
      { brand: "Hero / Hero Honda", models: ["Splendor", "Passion", "CD Deluxe"] },
      { brand: "Honda", models: ["Activa"] },
      { brand: "Yamaha", models: ["FZ"] },
    ],
  },
  {
    slug: "mudguards",
    name: "Mudguards",
    shortName: "Mudguards",
    category: "Protection & Fenders",
    skuPlaceholder: "PI-MGD-SERIES",
    image: "/images/product-mudguards.jpg",
    imageAlt:
      "Illustrative studio render of a sculpted glossy metallic black motorcycle front mudguard",
    imageNote: "Illustrative visual — final finish varies by model",
    gallery: [
      { src: "/images/product-mudguards.jpg", alt: "Mudguard studio view", caption: "Primary Studio View (Illustrative)" },
      { src: "/images/hero-manufacturing.jpg", alt: "Injection molding line", caption: "Precision Molding Workflow" },
      { src: "/images/manufacturing-paintshop.jpg", alt: "PU coating booth", caption: "PU Paint Finishing" },
      { src: "/images/bg-export-logistics.jpg", alt: "Protective packaging and dispatch", caption: "Packaging & Dispatch" },
    ],
    tagline:
      "Front and rear fenders built with durable polymer molding and colour-matched PU paint finishes.",
    description:
      "Protective two-wheeler front and rear mudguards engineered to withstand road grit, water spray, and daily commuting stress. Manufactured through repeatable injection molding and finished with polyurethane coatings for clean sheen and aftermarket durability.",
    highlights: [
      "Available across front and rear fender profiles for popular models",
      "PU-painted exterior for smooth texture and lasting appearance",
      "Engineered to resist daily road spray, mud, and stone chips",
      "Inspected for contour symmetry and mounting-hole alignment",
    ],
    applications: [
      "Replacement front and rear motorcycle fenders",
      "Two-wheeler service centres and spare-part retailers",
      "Regional distributor stocking across commuter fleets",
      "International aftermarket export orders",
    ],
    specifications: [
      { label: "Product Family", value: "Front & Rear Two-Wheeler Mudguards", verified: true },
      { label: "Manufacturing Process", value: "Injection Molding + PU Painting", verified: true },
      { label: "Finish Type", value: "Matching PU Paint Finish", verified: true },
      { label: "Base Material Spec", value: "Available on enquiry", verified: false },
      { label: "Component Weight", value: "Model-wise weight on request", verified: false },
      { label: "UV / Impact Test Standard", value: "Shared upon technical request", verified: false },
      { label: "Standard Packing / MOQ", value: "Confirmed per order volume", verified: false },
    ],
    compatibleModels: [
      { brand: "Hero / Hero Honda", models: ["Splendor", "Passion Plus", "Stunner"] },
      { brand: "Honda", models: ["Shine"] },
      { brand: "Bajaj", models: ["CT-100"] },
      { brand: "TVS", models: ["Star Sport"] },
      { brand: "Yamaha", models: ["Crux"] },
      { brand: "Suzuki", models: ["Hayate"] },
    ],
  },
  {
    slug: "side-panels",
    name: "Side Panels",
    shortName: "Side Panels",
    category: "Body Panels",
    skuPlaceholder: "PI-SDP-SERIES",
    image: "/images/product-side-panels.jpg",
    imageAlt:
      "Illustrative studio render of a matched pair of sculpted glossy black motorcycle side body panels",
    imageNote: "Illustrative visual — final finish varies by model",
    gallery: [
      { src: "/images/product-side-panels.jpg", alt: "Side panels pair studio view", caption: "Primary Studio View (Illustrative)" },
      { src: "/images/bg-brands-contours.jpg", alt: "Painted fairing contour finish", caption: "Surface Contour Detail" },
      { src: "/images/manufacturing-paintshop.jpg", alt: "PU paint finishing booth", caption: "Dedicated PU Paint Shop" },
      { src: "/images/manufacturing-qc.jpg", alt: "Visual finish inspection", caption: "Quality Inspection" },
    ],
    tagline:
      "Injection-molded side body cowls shaped for clean frame integration and high-gloss surface uniformity.",
    description:
      "Left and right painted side panels manufactured to enclose and accentuate two-wheeler mid-frame sections. Produced with controlled molding cycles and finished in-house to support crisp visual continuity with adjacent tank and tail contours.",
    highlights: [
      "Left/right matched profile construction for neat side integration",
      "Clean molded contours and trimmed edges for smooth installation",
      "Uniform PU-painted finish screened for gloss and blemish control",
      "Quality-checked from raw polymer intake through protective packing",
    ],
    applications: [
      "Mid-body replacement panels for commuter motorcycles",
      "Refurbishment and accidental-damage repair supply",
      "Multi-model spare-parts wholesale distribution",
      "Bulk aftermarket containerised export",
    ],
    specifications: [
      { label: "Product Family", value: "Motorcycle Side Body Panels", verified: true },
      { label: "Manufacturing Process", value: "Injection Molding + PU Surface Finishing", verified: true },
      { label: "Configuration", value: "Left / Right Panel Sets (Model-Specific)", verified: true },
      { label: "Base Polymer Spec", value: "Available on enquiry", verified: false },
      { label: "Paint Film Thickness", value: "Datasheet available on request", verified: false },
      { label: "Decal / Sticker Option", value: "Confirmed per model on enquiry", verified: false },
      { label: "Carton Packing / MOQ", value: "Standard / export master carton", verified: false },
    ],
    compatibleModels: [
      { brand: "Honda", models: ["Unicorn", "Shine"] },
      { brand: "Yamaha", models: ["Libero"] },
    ],
  },
  {
    slug: "tail-panels",
    name: "Tail Panels",
    shortName: "Tail Panels",
    category: "Body Panels",
    skuPlaceholder: "PI-TLP-SERIES",
    image: "/images/product-tail-panels.jpg",
    imageAlt:
      "Illustrative studio render of a streamlined glossy obsidian-black motorcycle rear tail panel",
    imageNote: "Illustrative visual — final finish varies by model",
    gallery: [
      { src: "/images/product-tail-panels.jpg", alt: "Tail panel studio view", caption: "Primary Studio View (Illustrative)" },
      { src: "/images/bg-brands-contours.jpg", alt: "Glossy painted body contours", caption: "Gloss & Contour Reference" },
      { src: "/images/about-factory.jpg", alt: "Mold preparation and tooling", caption: "Tooling & Finishing Prep" },
      { src: "/images/bg-export-logistics.jpg", alt: "Protective freight packaging", caption: "Protective Dispatch Prep" },
    ],
    tagline:
      "Streamlined rear cowl and tail panels delivering clean aesthetics and reliable structural enclosure.",
    description:
      "Injection-molded rear tail panels crafted to complete the aft silhouette of commuter and executive motorcycles. Each panel undergoes finish inspection to maintain smooth painted reflections and dependable rear mounting alignment.",
    highlights: [
      "Engineered rear body enclosure for neat seat-to-tail alignment",
      "Dedicated PU painting for deep colour consistency and finish life",
      "Produced using quality-screened polymer materials",
      "Careful protective handling prior to dispatch to avoid scuffs",
    ],
    applications: [
      "Rear tail cowl replacement for two-wheelers",
      "Body-kit restoration and insurance-repair supply chains",
      "Distributor catalogues across India and export territories",
      "Model-specific painted spare-parts fulfilment",
    ],
    specifications: [
      { label: "Product Family", value: "Motorcycle Rear Tail Panels", verified: true },
      { label: "Manufacturing Process", value: "Injection Molding + PU Painting", verified: true },
      { label: "Surface Treatment", value: "Painted Gloss Exterior", verified: true },
      { label: "Polymer Grade", value: "Available on enquiry", verified: false },
      { label: "Dimensional Tolerance", value: "Model-specific · datasheet on request", verified: false },
      { label: "Shade Options", value: "Shade card shared on enquiry", verified: false },
      { label: "Packing / MOQ", value: "Confirmed per order volume", verified: false },
    ],
    compatibleModels: [
      { brand: "Honda", models: ["Shine", "Unicorn"] },
      { brand: "Yamaha", models: ["Libero"] },
      { brand: "Bajaj", models: ["Discover — verify exact fitment list"] },
    ],
  },
  {
    slug: "headlights",
    name: "Headlights & Assemblies",
    shortName: "Headlights",
    category: "Lighting Systems",
    skuPlaceholder: "PI-HDL-SERIES",
    image: "/images/product-headlights.jpg",
    imageAlt:
      "Illustrative studio render of a precision two-wheeler headlight assembly unit",
    imageNote: "Illustrative visual — final finish varies by model",
    gallery: [
      { src: "/images/product-headlights.jpg", alt: "Headlight assembly studio view", caption: "Primary Studio View (Illustrative)" },
      { src: "/images/manufacturing-qc.jpg", alt: "Inspection under crisp LED light", caption: "Clarity & Housing QC" },
      { src: "/images/hero-manufacturing.jpg", alt: "Molding production floor", caption: "Housing Molding Workflow" },
      { src: "/images/bg-export-logistics.jpg", alt: "Protective packing for transit", caption: "Protective Freight Packing" },
    ],
    tagline:
      "Complete two-wheeler headlight units and housings inspected for clarity, structural strength, and fitment.",
    description:
      "Two-wheeler headlight assemblies manufactured to standard and custom aftermarket specifications. Quality-tested for housing strength, exterior finish, and clear lens presentation to serve popular motorcycle and scooter lines.",
    highlights: [
      "Complete headlamp assembly units for key commuter models",
      "Inspected for housing integrity, lens clarity, and clean finish",
      "Built to support standard and specified aftermarket requirements",
      "Packed carefully to protect lenses during freight and handling",
    ],
    applications: [
      "Direct aftermarket headlight assembly replacement",
      "Two-wheeler electrical & body-parts distributors",
      "Fleet maintenance and repair workshops",
      "Export spare-parts consolidation orders",
    ],
    specifications: [
      { label: "Product Family", value: "Two-Wheeler Headlight Assemblies", verified: true },
      { label: "Construction", value: "Molded Housing & Lens Assembly", verified: true },
      { label: "Quality Focus", value: "Strength, Finish & Visual Clarity Checks", verified: true },
      { label: "Lens Material & Coating", value: "Datasheet available on request", verified: false },
      { label: "Bulb / Wattage Rating", value: "Model-specific electrical spec", verified: false },
      { label: "Beam / Photometric Compliance", value: "Details shared on formal enquiry", verified: false },
      { label: "Packing / MOQ", value: "Individual / master carton packing", verified: false },
    ],
    compatibleModels: [
      { brand: "TVS", models: ["Apache"] },
      { brand: "Honda", models: ["Aviator"] },
      { brand: "Hero / Hero Honda", models: ["Glamour"] },
    ],
  },
  {
    slug: "indicators",
    name: "Turn Indicators",
    shortName: "Indicators",
    category: "Lighting Systems",
    skuPlaceholder: "PI-IND-SERIES",
    image: "/images/product-indicators.jpg",
    imageAlt:
      "Illustrative studio render of a matched pair of amber-lens motorcycle turn signal indicator lamps",
    imageNote: "Illustrative visual — final finish varies by model",
    gallery: [
      { src: "/images/product-indicators.jpg", alt: "Turn indicators studio view", caption: "Primary Studio View (Illustrative)" },
      { src: "/images/manufacturing-qc.jpg", alt: "Multi-stage visual inspection", caption: "In-Process & Final QC" },
      { src: "/images/about-factory.jpg", alt: "Tooling and finishing engineering", caption: "Tooling & Assembly Care" },
      { src: "/images/bg-export-logistics.jpg", alt: "Dispatch packaging preparation", caption: "Packaging & Dispatch" },
    ],
    tagline:
      "Durable two-wheeler turn signal indicator lamps designed for everyday vibration and weather exposure.",
    description:
      "Aftermarket turning indicator assemblies manufactured for popular Indian motorcycle platforms. Produced with attention to lens finish, housing toughness, and reliable day-to-day visibility under varied riding conditions.",
    highlights: [
      "Rugged body construction intended for routine road vibration",
      "Crisp lens presentation inspected for visual uniformity",
      "Available for widely serviced commuter motorcycle lines",
      "Quality-checked at multiple production stages before packing",
    ],
    applications: [
      "Front and rear turn-signal replacement on motorcycles",
      "Retail spare-parts counters and service garages",
      "Multi-SKU distributor replenishment",
      "International two-wheeler aftermarket exports",
    ],
    specifications: [
      { label: "Product Family", value: "Two-Wheeler Turn Signal Indicators", verified: true },
      { label: "Manufacturing Focus", value: "Durable Molded Housing & Lens Assembly", verified: true },
      { label: "Inspection Stage", value: "In-Process & Final Visual QC", verified: true },
      { label: "Light Source Type", value: "Model-specific configuration", verified: false },
      { label: "Voltage / Connector Spec", value: "Confirmed per model on enquiry", verified: false },
      { label: "Ingress / Vibration Rating", value: "Shared upon technical request", verified: false },
      { label: "Set Packing / MOQ", value: "Pair / master carton packing", verified: false },
    ],
    compatibleModels: [
      { brand: "Bajaj", models: ["Pulsar"] },
      { brand: "Hero / Hero Honda", models: ["Passion"] },
    ],
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((product) => product.slug === slug) || null;
}

export function getRelatedProducts(currentSlug, count = 3) {
  return PRODUCTS.filter((product) => product.slug !== currentSlug).slice(0, count);
}
