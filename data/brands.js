/**
 * Compatible brands & referenced two-wheeler models for aftermarket fitment.
 *
 * IMPORTANT LEGAL & ACCURACY NOTICE:
 * All brand and model names listed below are trademarks of their respective
 * owners and are referenced strictly to indicate aftermarket part compatibility
 * found in publicly available Poonam Industries catalog listings.
 * Poonam Industries does NOT claim official OEM partnership, endorsement, or
 * brand authorization.
 */

export const COMPATIBILITY_DISCLAIMER =
  "All third-party brand and model names are used strictly for aftermarket fitment and compatibility reference. Poonam Industries is an independent manufacturer and does not claim official OEM partnership, sponsorship, or authorization from any listed brand.";

export const BRANDS = [
  {
    id: "hero",
    name: "Hero / Hero Honda",
    segment: "Commuter Motorcycles",
    summary:
      "Aftermarket painted body parts and lighting assemblies referenced for high-volume commuter models.",
    models: [
      { name: "Splendor", products: ["Headlight Visors", "Mudguards"] },
      { name: "Splendor Plus", products: ["Mudguards"] },
      { name: "CD Deluxe", products: ["Headlight Visors"] },
      { name: "Passion", products: ["Headlight Visors", "Turn Indicators"] },
      { name: "Passion Plus", products: ["Mudguards"] },
      { name: "Passion Pro", products: ["Headlight Visors"] },
      { name: "Glamour", products: ["Headlights & Assemblies"] },
      { name: "Stunner", products: ["Mudguards"] },
    ],
  },
  {
    id: "honda",
    name: "Honda",
    segment: "Scooters & Executive Motorcycles",
    summary:
      "Aftermarket plastic body panels, visors, mudguards, and headlamp units for widely serviced models.",
    models: [
      { name: "Activa", products: ["Headlight Visors"] },
      { name: "Shine", products: ["Mudguards", "Side Panels", "Tail Panels"] },
      { name: "Unicorn", products: ["Side Panels", "Tail Panels"] },
      { name: "Aviator", products: ["Headlights & Assemblies"] },
    ],
  },
  {
    id: "bajaj",
    name: "Bajaj",
    segment: "Commuter & Sport-Commuter Motorcycles",
    summary:
      "Aftermarket fenders, indicators, and body-component references for popular street platforms.",
    models: [
      { name: "Pulsar", products: ["Turn Indicators"] },
      { name: "CT-100", products: ["Mudguards"] },
      { name: "Discover", products: ["Tail Panels"] },
    ],
  },
  {
    id: "tvs",
    name: "TVS",
    segment: "Commuter & Performance Motorcycles",
    summary:
      "Referenced aftermarket mudguards and headlight assembly compatibility across select models.",
    models: [
      { name: "Apache", products: ["Headlights & Assemblies"] },
      { name: "Star Sport", products: ["Mudguards"] },
    ],
  },
  {
    id: "yamaha",
    name: "Yamaha",
    segment: "Commuter & Street Motorcycles",
    summary:
      "Selected painted visors, fenders, and side/tail panel references for aftermarket replacement.",
    models: [
      { name: "FZ", products: ["Headlight Visors"] },
      { name: "Libero", products: ["Side Panels", "Tail Panels"] },
      { name: "Crux", products: ["Mudguards"] },
    ],
  },
  {
    id: "suzuki",
    name: "Suzuki",
    segment: "Commuter Motorcycles",
    summary:
      "Aftermarket mudguard compatibility referenced in public catalog listings.",
    models: [{ name: "Hayate", products: ["Mudguards"] }],
  },
];
