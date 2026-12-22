/**
 * Central company profile data for POONAM INDUSTRIES.
 *
 * Truthfulness notes:
 * - Only verified company capabilities and origin facts are included.
 * - Direct phone numbers, emails, street addresses, certifications, and
 *   exact output volumes are intentionally NOT invented; visitors are
 *   directed to the validated Business & Export enquiry channels instead.
 */

export const COMPANY_INFO = {
  name: "Poonam Industries",
  shortName: "Poonam",
  tagline: "Precision in Every Part. Excellence in Every Detail.",
  foundedYear: "1988",
  formerName: "Sagar Scooter Syndicate",
  region: "New Delhi, India",
  coreBusiness:
    "Manufacturer, supplier, and exporter of plastic painted body parts and lighting assemblies for two-wheelers (motorcycles and scooters).",
  summary:
    "Originating in 1988 in New Delhi as Sagar Scooter Syndicate, Poonam Industries evolved from a two-wheeler parts distribution house into a dedicated manufacturer and exporter of injection-molded, PU-painted body components built for durability, refined finish, and dependable aftermarket reliability.",
  qualityMotto:
    "Quality is first and customers are the highest, keeping sustainable development.",

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Manufacturing", href: "/manufacturing" },
    { label: "Brands", href: "/brands" },
    { label: "Contact", href: "/contact" },
  ],

  strengths: [
    {
      title: "Rooted Since 1988",
      metric: "1988",
      description:
        "Continuous heritage beginning as Sagar Scooter Syndicate in New Delhi, evolving into focused two-wheeler component manufacturing.",
      verified: true,
    },
    {
      title: "Core Product Families",
      metric: "06",
      description:
        "Dedicated lines covering headlight visors, mudguards, side panels, tail panels, headlight assemblies, and turn indicators.",
      verified: true,
    },
    {
      title: "Dedicated Finishing",
      metric: "PU Paint",
      description:
        "In-house polyurethane paint shop focused on uniform gloss, smooth texture, and lasting surface protection.",
      verified: true,
    },
    {
      title: "Industrial Supply",
      metric: "B2B",
      description:
        "Structured enquiry channels serving both Indian aftermarket distribution partners and international export buyers.",
      verified: true,
    },
  ],

  mission: [
    "Meet the dynamic challenges of domestic and global two-wheeler component markets.",
    "Deliver consistent customer delight through cost competitiveness and dependable supply.",
    "Continuously upgrade engineering skills, tooling workflows, and internal manufacturing processes.",
  ],

  vision: [
    "Build a world-class industrial enterprise and become a preferred supplier to global customers.",
    "Rapidly adopt proven, cutting-edge molding and surface-finishing technologies.",
    "Persistently elevate product quality and reliability for demanding operational conditions.",
    "Maintain scalable volume handling and structural cost-effectiveness through process innovation.",
  ],

  values: [
    {
      title: "Quality First",
      description:
        "Every component phase — from incoming raw material evaluation to final protective packaging — follows structured inspection.",
    },
    {
      title: "Engineering Discipline",
      description:
        "Focused R&D, tooling upkeep, and repeatable injection-molding practices aimed at consistent fitment and finish.",
    },
    {
      title: "Customer Commitment",
      description:
        "Transparent business communication and dependable aftermarket support for distributors and export buyers.",
    },
    {
      title: "Sustainable Development",
      description:
        "Long-term operational responsibility built around durable components, efficient material use, and lasting partnerships.",
    },
  ],

  whyChooseUs: [
    {
      title: "Dedicated Injection Molding",
      description:
        "Purpose-built molding workflows tailored for intricate two-wheeler body geometries and mounting tabs.",
      icon: "Cpu",
    },
    {
      title: "In-House PU Paint Shop",
      description:
        "Dedicated polyurethane finishing facilities designed for uniform gloss, shade appeal, and surface longevity.",
      icon: "Sparkles",
    },
    {
      title: "Stage-Wise Quality Checks",
      description:
        "Dedicated quality professionals review raw material intake, molding integrity, paint finish, and final packing.",
      icon: "ShieldCheck",
    },
    {
      title: "R&D & Workmanship",
      description:
        "Continuous focus on tooling accuracy, surface workmanship, and dependable aftermarket compatibility.",
      icon: "Compass",
    },
    {
      title: "Domestic & Export Ready",
      description:
        "Structured enquiry channels supporting both Indian distribution partners and international bulk procurement.",
      icon: "Globe2",
    },
    {
      title: "Trusted Material Sourcing",
      description:
        "Components manufactured using quality-screened polymer resins and finishing consumables from vetted vendors.",
      icon: "Layers",
    },
  ],

  manufacturingStages: [
    {
      step: "01",
      title: "Raw Material Intake",
      description:
        "Polymer granules, colour masterbatches, and coating consumables are sourced from trusted vendors and visually checked by batch prior to production release.",
      statusNote: "Incoming Screening",
      image: "/images/bg-about-heritage.jpg",
      checkpoints: [
        "Vetted vendor sourcing",
        "Incoming batch visual review",
        "Resin & masterbatch readiness",
      ],
    },
    {
      step: "02",
      title: "Injection Molding",
      description:
        "Controlled injection-molding cycles shape headlight visors, mudguards, side panels, tail panels, and lighting housings with consistent structural integrity.",
      statusNote: "Core Molding Line",
      image: "/images/hero-manufacturing.jpg",
      checkpoints: [
        "Tooling & mold alignment",
        "Controlled cycle consistency",
        "Mounting geometry checks",
      ],
    },
    {
      step: "03",
      title: "Component Finishing",
      description:
        "Molded parts undergo careful de-flashing, edge trimming, and surface preparation so contours feel crisp and clean prior to coating.",
      statusNote: "Prep & Trim",
      image: "/images/about-factory.jpg",
      checkpoints: [
        "Clean parting-line trimming",
        "Surface blemish removal",
        "Pre-paint prep readiness",
      ],
    },
    {
      step: "04",
      title: "PU Painting",
      description:
        "In our dedicated polyurethane (PU) paint shop, prepared body parts receive smooth, uniform coating designed for lasting gloss and outdoor durability.",
      statusNote: "Dedicated Paint Shop",
      image: "/images/manufacturing-paintshop.jpg",
      checkpoints: [
        "Dedicated PU paint workflow",
        "Uniform gloss & surface sheen",
        "Shade consistency screening",
      ],
    },
    {
      step: "05",
      title: "Quality Inspection",
      description:
        "Dedicated quality control personnel inspect visual finish, surface uniformity, structural integrity, and fitment cues before approving components.",
      statusNote: "Stage-Wise QA",
      image: "/images/manufacturing-qc.jpg",
      checkpoints: [
        "Multi-stage visual inspection",
        "Finish & lens clarity review",
        "Fitment cue verification",
      ],
    },
    {
      step: "06",
      title: "Packaging & Dispatch",
      description:
        "Approved components are prepared with surface-protective packaging tailored for domestic distribution and international export transit.",
      statusNote: "Freight Protection",
      image: "/images/bg-export-logistics.jpg",
      checkpoints: [
        "Surface-protective wrapping",
        "Order-matched packing preparation",
        "Domestic & export dispatch support",
      ],
    },
  ],

  certificationsNotice:
    "Specific ISO / IATF certifications are not asserted here. Applicable quality documentation and inspection reports are shared directly upon formal business or export enquiry.",

  contact: {
    regionLabel: "New Delhi, India",
    directChannelNote:
      "Direct phone numbers, email addresses, and verified unit street addresses are provided directly upon formal enquiry through our Business or Export desk.",
    officeHours: "Confirmed upon enquiry via our Business Desk.",
    exportNote:
      "Target export regions, Incoterms, and minimum order quantities are confirmed individually based on product line and order volume.",
    facilitiesSummary: [
      {
        label: "Manufacturing Presence",
        detail: "Industrial manufacturing & finishing operations referenced in New Delhi, India.",
      },
      {
        label: "Domestic Supply",
        detail: "Supporting aftermarket distributors, wholesalers, and repair networks across India.",
      },
      {
        label: "Export Desk",
        detail: "Dedicated international procurement intake for bulk spare-parts enquiries.",
      },
    ],
    socials: [],
    legalEntityNote:
      "Registered corporate entity details are shared upon formal written enquiry.",
  },
};
