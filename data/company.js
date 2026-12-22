/**
 * Central company profile data for POONAM INDUSTRIES.
 *
 * Source notes:
 * - Core identity, origin (1988 as Sagar Scooter Syndicate), product focus,
 *   quality motto, mission, vision, and Delhi facility addresses are sourced
 *   from public Poonam Industries company records (poonamindustries.co).
 * - Unverified details (certifications, exact monthly capacity, employee count,
 *   office hours, social links, legal registration numbers) are explicitly
 *   flagged as editable placeholders pending official confirmation.
 */

export const COMPANY_INFO = {
  name: "Poonam Industries",
  shortName: "POONAM",
  tagline: "Engineering Excellence. Built for the Future.",
  foundedYear: "1988",
  formerName: "Sagar Scooter Syndicate",
  coreBusiness:
    "Manufacturer, supplier, and exporter of plastic painted body parts and accessories for two-wheelers (motorcycles and scooters).",
  summary:
    "Originating in 1988 in Delhi as Sagar Scooter Syndicate, Poonam Industries has grown into a dedicated manufacturer and exporter of precision-molded, PU-painted two-wheeler body components engineered for durability, finish consistency, and aftermarket reliability.",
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
        "Continuous lineage beginning as Sagar Scooter Syndicate in Delhi, evolving into a focused two-wheeler body component manufacturer.",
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
      title: "Delhi Industrial Footprint",
      metric: "03",
      description:
        "Three referenced operational addresses across Bawana Industrial Area and Prahladpur Industrial Area in Delhi.",
      verified: true,
    },
    {
      title: "Monthly Output Capacity",
      metric: "Editable",
      description:
        "[Placeholder: Insert verified monthly molding & paint-shop output volume after client confirmation.]",
      verified: false,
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
        "Every component phase—from incoming raw material evaluation to final protective packaging—follows structured inspection.",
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
        "Dedicated polyurethane finishing facilities designed for uniform gloss, shade matching, and surface longevity.",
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
      title: "Trusted Raw Material Sourcing",
      description:
        "Components manufactured using quality-screened polymer resins and finishing consumables from vetted vendors.",
      icon: "Layers",
    },
  ],

  manufacturingStages: [
    {
      step: "01",
      title: "Raw Material Intake & Screening",
      description:
        "Polymer granules, color masterbatches, and PU coating consumables are received from trusted vendors and visually/batch checked prior to production release.",
      statusNote: "Incoming Batch Check",
    },
    {
      step: "02",
      title: "Tooling Prep & R&D Engineering",
      description:
        "Precision molds and fixtures are verified for mounting accuracy, parting-line cleanliness, and model-specific contour alignment.",
      statusNote: "Pre-Production Verification",
    },
    {
      step: "03",
      title: "Injection Molding",
      description:
        "Controlled molding cycles form headlight visors, mudguards, side panels, tail panels, and lighting housings with consistent structural integrity.",
      statusNote: "Core Molding Line",
    },
    {
      step: "04",
      title: "Surface Preparation & PU Paint Shop",
      description:
        "Molded parts undergo careful surface prep and polyurethane coating to achieve uniform gloss, smooth texture, and durable weather resistance.",
      statusNote: "Dedicated Paint Shop",
    },
    {
      step: "05",
      title: "Multi-Stage Quality Inspection",
      description:
        "Dedicated quality control personnel inspect dimensional fit cues, finish uniformity, edge trimming, and visual presentation before approval.",
      statusNote: "Stage-Wise QA",
    },
    {
      step: "06",
      title: "Protective Packaging & Dispatch",
      description:
        "Approved components are prepared with surface-protective packaging tailored for domestic distribution and international export transit.",
      statusNote: "Domestic & Export Ready",
    },
  ],

  certificationsNotice:
    "Applicable quality documentation, inspection reports, and compliance records are shared directly upon formal business or export enquiry.",

  contact: {
    phones: ["+91-9868510474", "+91-9210714053"],
    email: "kinny0001@gmail.com",
    officeHours: "Please call or email to confirm business & dispatch hours.",
    exportNote:
      "Target export regions, Incoterms, and minimum order quantities are confirmed individually based on product line and volume.",
    locations: [
      {
        label: "Manufacturing Unit I",
        address:
          "N-6, Sector-1, DSIIDC, Bawana Industrial Area, North West Delhi, Delhi - 110039, India",
      },
      {
        label: "Manufacturing Unit II",
        address:
          "J-230, Sector-1, DSIIDC, Bawana Industrial Area, Delhi - 110039, India",
      },
      {
        label: "Industrial Facility III",
        address:
          "Khasra No. 52/32/1, Prahladpur Industrial Area, Prahladpur Bangar, New Delhi - 110042, India",
      },
    ],
    socials: [],
    legalEntityNote:
      "Registered corporate entity details are available upon formal written enquiry.",
  },
};
