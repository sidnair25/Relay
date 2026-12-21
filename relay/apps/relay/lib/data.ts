// Sample data for Phase 1. In Phase 2 this comes from the Supabase database instead.
// Names, prices and distances are placeholders, matching the Figma screens.

export type VehicleType = "Car" | "Two-wheeler" | "Truck";
export type Fuel = "Petrol" | "Diesel" | "CNG" | "Electric";

export type Vehicle = {
  id: string;
  type: VehicleType;
  model: string;
  plate: string;
  fuel: Fuel;
};

export const vehicleModels: Record<VehicleType, string[]> = {
  Car: ["Maruti Suzuki Swift LXI", "Hyundai i20 Asta", "Tata Nexon XZ", "Honda City V", "Toyota Innova Crysta", "Volkswagen Polo"],
  "Two-wheeler": ["Honda Activa 6G", "TVS Jupiter", "Royal Enfield Classic 350", "Bajaj Pulsar 150", "Ather 450X"],
  Truck: ["Tata Ace Gold", "Mahindra Bolero Pik-Up", "Ashok Leyland Dost"],
};

export const issueAreas: Record<string, string[]> = {
  Engine: ["Engine overheating", "Won't start", "Strange noise", "Warning light on"],
  Battery: ["Battery dead", "Car won't crank", "Lights dim"],
  Tyres: ["Flat tyre", "Puncture", "Tyre burst"],
  Brakes: ["Brakes feel soft", "Grinding noise"],
  "Fuel and charging": ["Ran out of fuel", "EV battery low"],
  "Not sure": ["Something feels wrong"],
};

export type Workshop = {
  id: string;
  name: string;
  kind: "Authorised" | "Independent";
  brand?: string;
  area: string;
  distanceKm: number;
  etaMin: number;
  rating: number;
  reviews: number;
  visitFee: number;
  hours: string;
  worksOn: string[];
  prices: [string, string][];
};

export const workshops: Workshop[] = [
  {
    id: "shabbir-auto-works",
    name: "Shabbir Auto Works",
    kind: "Independent",
    area: "Hosakerehalli",
    distanceKm: 1.2,
    etaMin: 12,
    rating: 4.7,
    reviews: 318,
    visitFee: 350,
    hours: "Open until 9:00 pm",
    worksOn: ["Cars", "Two-wheelers"],
    prices: [
      ["Visit and inspection", "₹350"],
      ["Coolant top-up", "₹250 + coolant"],
      ["Thermostat replacement", "₹900 + part"],
      ["Radiator fan repair", "₹600–1,200"],
    ],
  },
  {
    id: "maruti-arena-service",
    name: "Maruti Arena Service",
    kind: "Authorised",
    brand: "Maruti Suzuki",
    area: "Banashankari",
    distanceKm: 2.8,
    etaMin: 20,
    rating: 4.5,
    reviews: 1204,
    visitFee: 450,
    hours: "Open until 8:00 pm",
    worksOn: ["Cars"],
    prices: [
      ["Visit and inspection", "₹450"],
      ["Coolant top-up", "₹300 + coolant"],
      ["Thermostat replacement", "₹1,100 + part"],
    ],
  },
  {
    id: "sri-ganesh-motors",
    name: "Sri Ganesh Motors",
    kind: "Independent",
    area: "Kathriguppe",
    distanceKm: 3.4,
    etaMin: 24,
    rating: 4.3,
    reviews: 96,
    visitFee: 300,
    hours: "Open until 10:00 pm",
    worksOn: ["Cars", "Two-wheelers", "Trucks"],
    prices: [
      ["Visit and inspection", "₹300"],
      ["Flat tyre change", "₹250"],
      ["Battery jump-start", "₹300"],
    ],
  },
];

export const towFare = { base: 2500, perKm: 120 };

export const sampleLocation = {
  street: "10, 1st Main Rd, Hosakerehalli",
  landmark: "Near Indian Oil petrol bunk, Bengaluru 560085",
  lat: 12.9271,
  lng: 77.5464,
};

export const helplines = [
  { number: "112", title: "All emergencies", description: "Police, fire and ambulance", urgent: true },
  { number: "1073", title: "Road accidents", description: "Accident response on any road", urgent: false },
  { number: "1033", title: "National highways", description: "NHAI help on national highways", urgent: false },
];

export type Guide = {
  slug: string;
  title: string;
  minutes: number;
  level: "Easy" | "Moderate";
  for: string;
  safety: string;
  tools: string[];
  steps: string[];
};

export const guides: Guide[] = [
  {
    slug: "change-a-flat-tyre",
    title: "Change a flat tyre",
    minutes: 8,
    level: "Easy",
    for: "Cars",
    safety: "Park on flat ground away from traffic, turn on hazard lights and apply the handbrake.",
    tools: ["Spare tyre", "Jack", "Wheel spanner"],
    steps: [
      "Loosen the wheel nuts slightly while the car is still on the ground",
      "Jack up the car until the tyre is off the ground",
      "Remove the nuts and the flat tyre",
      "Fit the spare and tighten the nuts by hand",
      "Lower the car, then tighten the nuts fully in a star pattern",
    ],
  },
  {
    slug: "jump-start-a-battery",
    title: "Jump-start a dead battery",
    minutes: 6,
    level: "Easy",
    for: "Cars",
    safety: "Switch off both vehicles and keep the cable clamps from touching each other.",
    tools: ["Jumper cables", "A second vehicle"],
    steps: [
      "Connect red to the dead battery's + terminal, then to the good battery's +",
      "Connect black to the good battery's − terminal, then to bare metal on the dead car",
      "Start the good car and let it run for 2 minutes",
      "Start your car, then remove the cables in reverse order",
    ],
  },
  {
    slug: "replace-the-air-filter",
    title: "Replace the air filter",
    minutes: 10,
    level: "Moderate",
    for: "Cars",
    safety: "Let the engine cool down before you open the bonnet.",
    tools: ["New air filter", "Screwdriver (some models)"],
    steps: ["Open the bonnet and find the air filter box", "Unclip the cover and lift out the old filter", "Drop in the new filter and close the cover"],
  },
];

export const nearbyPlaces = {
  Fuel: [
    { name: "Indian Oil · Hosakerehalli", meta: "0.4 km · Petrol, diesel, air", open: true },
    { name: "HP Petrol Pump · Outer Ring Rd", meta: "1.1 km · Petrol, diesel, CNG", open: true },
    { name: "Bharat Petroleum · Banashankari", meta: "2.0 km · Petrol, diesel", open: false },
  ],
  "EV charging": [
    { name: "Tata Power EZ Charge · Banashankari", meta: "1.6 km · 2 fast chargers", open: true },
    { name: "Ather Grid · Kathriguppe", meta: "2.3 km · Two-wheelers", open: true },
  ],
  "Service centres": [
    { name: "Maruti Arena Service", meta: "2.8 km · Authorised", open: true },
    { name: "Sri Ganesh Motors", meta: "3.4 km · Independent", open: true },
  ],
} as const;

export const contacts = [
  { name: "Amma", phone: "+91 98860 41122" },
  { name: "Rahul (brother)", phone: "+91 99001 37845" },
  { name: "Priya", phone: "+91 97400 22918" },
];

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

export const vehicleIcon = (type: string): "car" | "bike" | "truck" => (type === "Two-wheeler" ? "bike" : type === "Truck" ? "truck" : "car");
