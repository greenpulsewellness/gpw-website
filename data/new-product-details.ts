import type { ProductDetail, ProductFaq, ProductFeature, ProductSpecItem } from "./products-data";

/**
 * Detail pages for the products added in the November 2026 catalogue refresh.
 *
 * Full supplier specifications aren't in yet, so these pages describe only what is confirmed
 * (type, size class, key feature) and point to the enquiry for the rest. Replace with fuller
 * copy as spec sheets arrive. Wellness wording only: no treatment claims, no prices.
 */

type Family = "sauna" | "plunge" | "cryo" | "chair" | "compression" | "gun";

const SPECS_ON_REQUEST = "Shared with your quote";

const FAMILY: Record<
  Family,
  {
    duration: string;
    frequency: string;
    preparation: string[];
    steps: { step: string; instruction: string }[];
    safety: string;
    environments: { type: string; description: string }[];
    setupFaq: ProductFaq;
  }
> = {
  sauna: {
    duration: "15 to 30 minutes, building up gradually",
    frequency: "As desired, within the supplied guidance",
    preparation: ["Drink water before your session.", "Preheat the cabin to your chosen temperature."],
    steps: [
      { step: "Warm up", instruction: "Sit comfortably and let the infrared warmth build." },
      { step: "Relax", instruction: "Stay for your chosen time, leaving the cabin if you feel unwell." },
      { step: "Cool down", instruction: "Rest, rehydrate and cool down gradually afterwards." },
    ],
    safety:
      "Sauna use is not suitable for everyone. Consult a medical professional first, especially if you are pregnant, have a heart or blood-pressure condition, or take medication that affects heat tolerance.",
    environments: [
      { type: "Private Residences", description: "A compact personal sauna for a spare room, bedroom corner or home gym." },
      { type: "Spas & Wellness Studios", description: "A single-guest cabin that fits treatment rooms with limited space." },
    ],
    setupFaq: {
      question: "What does installation involve?",
      answer: "GreenPulse Wellness delivers and assembles the cabin. We confirm the power supply and space needed with you before delivery.",
    },
  },
  plunge: {
    duration: "As advised by your wellness professional",
    frequency: "Per your recovery programme",
    preparation: [
      "Confirm the water level and that the chiller has reached the set temperature.",
      "Make sure the area around the plunge is dry and non-slip.",
    ],
    steps: [
      { step: "Prepare", instruction: "Fill the plunge, start the chiller and let the water settle at the desired temperature." },
      { step: "Immerse", instruction: "Enter slowly and stay for the time recommended by your wellness professional." },
      { step: "Finish", instruction: "Exit carefully and warm up gradually." },
    ],
    safety:
      "Cold-water immersion is not suitable for everyone. Consult a medical professional first, especially if you have a heart or circulation condition.",
    environments: [
      { type: "Gyms & Sports Teams", description: "A cold plunge station for training and recovery blocks." },
      { type: "Spas & Longevity Centres", description: "A contrast-therapy station alongside saunas." },
      { type: "Private Residences", description: "A home recovery plunge for indoor or covered outdoor spaces." },
    ],
    setupFaq: {
      question: "What does installation involve?",
      answer: "GreenPulse Wellness delivers and sets up the plunge and chiller. We confirm the power, water and drainage needs with you before delivery.",
    },
  },
  cryo: {
    duration: "Short sessions, as configured by the trained operator",
    frequency: "Per your operator's programme",
    preparation: [
      "Operate the chamber only with a trained operator, following the supplied training and safety procedures.",
      "Make sure the room has the power supply and ventilation specified for the unit.",
    ],
    steps: [
      { step: "Screen", instruction: "The operator checks the guest is suitable and dressed in the required protective wear." },
      { step: "Session", instruction: "The guest enters the chamber for the time set by the operator." },
      { step: "Recover", instruction: "The guest exits and warms up gradually." },
    ],
    safety:
      "Cryotherapy is not suitable for everyone. Guests should be screened by the operator and consult a medical professional first, especially with a heart, circulation or respiratory condition. The chamber needs a trained operator and a room with the specified power and ventilation.",
    environments: [
      { type: "Wellness & Longevity Centres", description: "A signature cold-therapy service for members and guests." },
      { type: "Sports & Performance Facilities", description: "A recovery station for athletes and teams, run by trained staff." },
    ],
    setupFaq: {
      question: "What does the site need?",
      answer:
        "A trained operator, plus a room with the power supply and ventilation specified for the unit. GreenPulse Wellness reviews the site with you before installation.",
    },
  },
  chair: {
    duration: "As advised in the user manual",
    frequency: "As desired, within the supplied guidance",
    preparation: [
      "Place the chair on a level floor with enough clearance to recline.",
      "Sit back fully before starting a programme.",
    ],
    steps: [
      { step: "Settle in", instruction: "Sit back and choose a programme from the controller." },
      { step: "Adjust", instruction: "Fine-tune the recline and intensity to suit you." },
      { step: "Finish", instruction: "Let the programme end, then rise slowly." },
    ],
    safety:
      "Massage chairs are not suitable for everyone. Consult a medical professional before use, especially if you are pregnant, have a pacemaker or medical implant, an injury, or a spinal condition, and follow the supplied instructions.",
    environments: [
      { type: "Private Residences", description: "A relaxing chair for living rooms and home lounges." },
      { type: "Hotels, Lounges & Waiting Areas", description: "A comfortable amenity for guests and visitors." },
      { type: "Senior Living", description: "Easy-to-use relaxation seating for shared lounges." },
    ],
    setupFaq: {
      question: "Is delivery and setup included?",
      answer: "GreenPulse Wellness delivers and positions the chair, and shows you how to use the controls.",
    },
  },
  compression: {
    duration: "20 to 30 minutes, or as advised",
    frequency: "As desired, within the supplied guidance",
    preparation: ["Sit or lie comfortably with legs extended.", "Zip the leg sleeves fully closed before starting."],
    steps: [
      { step: "Fit", instruction: "Put on the leg sleeves and connect them to the control unit." },
      { step: "Select", instruction: "Choose a mode and pressure level that feels comfortable." },
      { step: "Relax", instruction: "Let the session run, then remove the sleeves." },
    ],
    safety:
      "Air compression is not suitable for everyone. Consult a medical professional first, especially if you are pregnant, or have a circulation, vein or skin condition, or a recent injury in the legs.",
    environments: [
      { type: "Gyms & Sports Teams", description: "Post-training recovery for athletes and members." },
      { type: "Physio & Recovery Studios", description: "A relaxing add-on between sessions." },
      { type: "Private Residences", description: "Everyday leg recovery at home." },
    ],
    setupFaq: {
      question: "Is training provided?",
      answer: "Yes. GreenPulse Wellness shows you how to fit the sleeves, choose modes and look after the system.",
    },
  },
  gun: {
    duration: "1 to 2 minutes per muscle area",
    frequency: "As desired, within the supplied guidance",
    preparation: ["Charge the device fully before first use.", "Choose the attachment that suits the area."],
    steps: [
      { step: "Start low", instruction: "Begin on the lowest setting and glide over the muscle." },
      { step: "Adjust", instruction: "Increase the intensity only as far as feels comfortable." },
      { step: "Finish", instruction: "Avoid bones, joints and the neck front; stop if anything feels uncomfortable." },
    ],
    safety:
      "Not suitable for everyone. Consult a medical professional first if you are pregnant, have a medical implant, a blood-clotting condition or an injury, and never use over bones, joints or broken skin.",
    environments: [
      { type: "Gyms & Sports Teams", description: "A take-anywhere warm-up and cool-down tool." },
      { type: "Retail & Corporate Gifting", description: "A compact, giftable recovery product." },
      { type: "Private Use", description: "Fits a gym bag, desk drawer or travel kit." },
    ],
    setupFaq: {
      question: "How is it charged?",
      answer: "It comes with a charging cable. Full charging details are shared with your quote.",
    },
  },
};

type Input = {
  id: string;
  family: Family;
  subtitle: string;
  tagline: string;
  overview: string[];
  heading: string;
  mechanism: string;
  points: string[];
  features: ProductFeature[];
  benefits: { title: string; description: string; metric?: string }[];
  specs: ProductSpecItem[];
  included: string[];
  faqs?: ProductFaq[];
  related: string[];
};

function detail(o: Input): ProductDetail {
  const f = FAMILY[o.family];
  return {
    id: o.id,
    subtitle: o.subtitle,
    tagline: o.tagline,
    overview: o.overview,
    mechanismOfAction: { heading: o.heading, description: o.mechanism, points: o.points },
    features: o.features,
    benefits: o.benefits,
    specGroups: [
      { category: "Key Details", items: o.specs },
      {
        category: "Full Specifications",
        items: [{ label: "Dimensions, power and materials", value: SPECS_ON_REQUEST }],
      },
    ],
    whatsIncluded: o.included,
    protocol: {
      recommendedDuration: f.duration,
      frequency: f.frequency,
      preparation: f.preparation,
      protocolSteps: f.steps,
      contraindications: [f.safety],
    },
    suitableEnvironments: f.environments,
    faqs: [
      ...(o.faqs ?? []),
      f.setupFaq,
      {
        question: "Where can I get the full specifications?",
        answer: "Send an enquiry and we will share the full specification sheet and photos with your quote.",
      },
    ],
    relatedProductIds: o.related,
  };
}

export const newProductDetails: Record<string, ProductDetail> = {
  "halo-1a-infrared-sauna-single-full-spectrum": detail({
    id: "halo-1a-infrared-sauna-single-full-spectrum",
    family: "sauna",
    subtitle: "Single-Person Full Spectrum Infrared Sauna",
    tagline: "Your own infrared sauna, without giving up a whole room.",
    overview: [
      "The Halo 1A is a single-person full-spectrum infrared sauna for homes and studios where space is limited. It sits alongside the Halo 1 as a second single-person option in the Halo range.",
      "Infrared heaters warm the body directly rather than heating the air to very high temperatures, so sessions feel gentle and comfortable.",
    ],
    heading: "Radiant Full-Spectrum Warmth",
    mechanism: "Full-spectrum infrared heaters emit radiant warmth that the body absorbs directly, creating a comfortable sweat at lower air temperatures than a traditional sauna.",
    points: [
      "Radiant heat warms the body directly instead of only heating the air.",
      "Lower cabin temperatures keep sessions comfortable to breathe in.",
      "A relaxing routine that supports unwinding after a long day.",
    ],
    features: [
      { title: "Full-Spectrum Heaters", description: "Near, mid and far infrared in one cabin.", iconName: "Flame" },
      { title: "Single-Person Cabin", description: "A compact footprint for small rooms.", iconName: "Layers" },
      { title: "Wooden Cabin", description: "A natural wood interior for a calm, warm feel.", iconName: "Trees" },
    ],
    benefits: [
      { title: "Fits Small Spaces", description: "A personal sauna that doesn't need a dedicated room.", metric: "1 Person" },
      { title: "Gentle Heat", description: "Comfortable radiant warmth for relaxation.", metric: "Full Spectrum" },
    ],
    specs: [
      { label: "Type", value: "Full-spectrum infrared sauna" },
      { label: "Capacity", value: "1 person" },
    ],
    included: ["Infrared sauna cabin", "Control panel", "User manual"],
    related: ["infrared-sauna-single-full-spectrum-mstar", "infrared-sauna-double-full-spectrum-mstar", "sauna-blanket-rl301"],
  }),

  "arctic-oval-cold-plunge": detail({
    id: "arctic-oval-cold-plunge",
    family: "plunge",
    subtitle: "Oval Single-Person Cold Plunge",
    tagline: "Everyday cold plunges at home, with no ice to buy.",
    overview: [
      "The Arctic Oval is a single-person cold plunge with an oval tub and a chiller that keeps the water at your chosen temperature, so there is no need to buy ice.",
      "Its compact size suits home recovery spaces, boutique studios and smaller gyms.",
    ],
    heading: "Chilled, Circulated Cold Water",
    mechanism: "A chiller cools and circulates the water, keeping it at a steady set temperature between sessions.",
    points: ["Holds a steady water temperature without ice.", "Oval shape for a comfortable seated plunge.", "Compact enough for smaller rooms."],
    features: [
      { title: "Oval Tub", description: "A comfortable seated shape for one person.", iconName: "Layers" },
      { title: "Chiller", description: "Keeps the water at your chosen temperature.", iconName: "Snowflake" },
    ],
    benefits: [
      { title: "No Ice Needed", description: "The chiller does the work between sessions.", metric: "Set & Hold" },
      { title: "Space-Friendly", description: "A single-person size for homes and studios.", metric: "1 Person" },
    ],
    specs: [
      { label: "Type", value: "Cold plunge with chiller" },
      { label: "Shape", value: "Oval" },
      { label: "Capacity", value: "1 person" },
    ],
    included: ["Oval cold plunge tub", "Chiller unit", "User manual"],
    related: ["arctic-octa-cold-plunge", "cold-plunge-single-round-yg", "arctic-steel-stainless-steel-cold-plunge-tub"],
  }),

  "arctic-octa-cold-plunge": detail({
    id: "arctic-octa-cold-plunge",
    family: "plunge",
    subtitle: "Octagonal Two-Person Cold Plunge",
    tagline: "A cold plunge built for sharing.",
    overview: [
      "The Arctic Octa is an octagonal cold plunge large enough for two people, with a chiller that keeps the water at a steady set temperature.",
      "It suits gyms, team facilities and spas that want a shared cold-water station.",
    ],
    heading: "Chilled, Circulated Cold Water",
    mechanism: "A chiller cools and circulates the water, keeping it at a steady set temperature between sessions.",
    points: ["Room for two people at once.", "Holds a steady water temperature without ice.", "A distinctive octagonal shape."],
    features: [
      { title: "Octagonal Tub", description: "Space for two people to plunge together.", iconName: "Layers" },
      { title: "Chiller", description: "Keeps the water at your chosen temperature.", iconName: "Snowflake" },
    ],
    benefits: [
      { title: "Shared Sessions", description: "Two guests can use it at the same time.", metric: "2 Persons" },
      { title: "No Ice Needed", description: "The chiller does the work between sessions.", metric: "Set & Hold" },
    ],
    specs: [
      { label: "Type", value: "Cold plunge with chiller" },
      { label: "Shape", value: "Octagonal" },
      { label: "Capacity", value: "2 persons" },
    ],
    included: ["Octagonal cold plunge tub", "Chiller unit", "User manual"],
    related: ["arctic-oval-cold-plunge", "cold-plunge-tub-new-ice-bath", "arctic-barrel-cold-plunge-drum"],
  }),

  "arctic-steel-stainless-steel-cold-plunge-tub": detail({
    id: "arctic-steel-stainless-steel-cold-plunge-tub",
    family: "plunge",
    subtitle: "Stainless Steel Oval Cold Plunge Tub",
    tagline: "A premium stainless steel plunge that looks as good as it feels.",
    overview: [
      "The Arctic Steel is an oval cold plunge tub made from stainless steel, paired with a chiller that keeps the water at a steady set temperature.",
      "Stainless steel gives a clean, premium look and an easy-to-wipe surface for busy recovery spaces.",
    ],
    heading: "Chilled, Circulated Cold Water",
    mechanism: "A chiller cools and circulates the water, keeping it at a steady set temperature between sessions.",
    points: ["Stainless steel tub with a premium finish.", "Holds a steady water temperature without ice.", "Easy-to-clean surfaces."],
    features: [
      { title: "Stainless Steel Tub", description: "A durable, premium oval tub.", iconName: "ShieldCheck" },
      { title: "Chiller", description: "Keeps the water at your chosen temperature.", iconName: "Snowflake" },
    ],
    benefits: [
      { title: "Premium Finish", description: "Stainless steel suits high-end spas and homes.", metric: "Stainless Steel" },
      { title: "Easy Upkeep", description: "Smooth surfaces are simple to wipe clean.", metric: "Low Maintenance" },
    ],
    specs: [
      { label: "Type", value: "Cold plunge with chiller" },
      { label: "Tub", value: "Stainless steel, oval" },
    ],
    included: ["Stainless steel cold plunge tub", "Chiller unit", "User manual"],
    related: ["arctic-barrel-cold-plunge-drum", "cold-plunge-tub-new-ice-bath", "arctic-oval-cold-plunge"],
  }),

  "arctic-barrel-cold-plunge-drum": detail({
    id: "arctic-barrel-cold-plunge-drum",
    family: "plunge",
    subtitle: "Barrel-Style Cold Plunge Drum",
    tagline: "A deep, upright plunge that makes a statement indoors or out.",
    overview: [
      "The Arctic Barrel is an upright, barrel-style cold plunge available in a steel or wood finish. A chiller keeps the water at a steady set temperature.",
      "Its upright shape gives a deep plunge in a small floor area, and the wood finish suits spa gardens and outdoor decks.",
    ],
    heading: "Chilled, Circulated Cold Water",
    mechanism: "A chiller cools and circulates the water, keeping it at a steady set temperature between sessions.",
    points: ["Upright barrel shape for a deep plunge.", "Steel or wood finish.", "Holds a steady water temperature without ice."],
    features: [
      { title: "Barrel Design", description: "A deep, upright plunge with a small footprint.", iconName: "Layers" },
      { title: "Steel or Wood Finish", description: "Choose the look that suits your space.", iconName: "Trees" },
      { title: "Chiller", description: "Keeps the water at your chosen temperature.", iconName: "Snowflake" },
    ],
    benefits: [
      { title: "Statement Piece", description: "A striking centrepiece for spas and outdoor areas.", metric: "Steel or Wood" },
      { title: "Small Footprint", description: "A deep plunge without a large floor area.", metric: "Upright" },
    ],
    specs: [
      { label: "Type", value: "Cold plunge drum with chiller" },
      { label: "Finish", value: "Steel or wood" },
    ],
    included: ["Cold plunge drum", "Chiller unit", "User manual"],
    related: ["arctic-steel-stainless-steel-cold-plunge-tub", "arctic-octa-cold-plunge", "cold-plunge-tub-new-ice-bath"],
  }),

  "arctic-cube-cryotherapy-chamber": detail({
    id: "arctic-cube-cryotherapy-chamber",
    family: "cryo",
    subtitle: "Cube Cryotherapy Chamber",
    tagline: "A signature cold-therapy service for your members and guests.",
    overview: [
      "The Arctic Cube is a cryotherapy chamber designed for commercial wellness and sports facilities that want to offer short, very cold sessions as a signature service.",
      "It is operated by trained staff and needs a room with the specified power supply and ventilation. GreenPulse Wellness reviews the site with you before installation.",
    ],
    heading: "Short Exposure to Very Cold Air",
    mechanism: "The chamber surrounds the guest with very cold, dry air for a short session controlled by the operator.",
    points: [
      "Short sessions controlled by a trained operator.",
      "A cold-therapy experience without water immersion.",
      "A premium service for members and guests.",
    ],
    features: [
      { title: "Operator Control", description: "Sessions are set and monitored by trained staff.", iconName: "Sliders" },
      { title: "Cube Chamber", description: "A dedicated cryotherapy cabin.", iconName: "Snowflake" },
    ],
    benefits: [
      { title: "Signature Service", description: "A standout offer for longevity and performance centres.", metric: "Premium" },
      { title: "Dry Cold", description: "Cold therapy without getting wet.", metric: "No Immersion" },
    ],
    specs: [
      { label: "Type", value: "Cryotherapy chamber" },
      { label: "Operation", value: "Trained operator required" },
      { label: "Site needs", value: "Specified power supply and ventilation" },
    ],
    included: ["Cryotherapy chamber", "Operator controls", "User and safety manual"],
    related: ["arctic-pod-mini-cryotherapy-chamber", "cold-plunge-tub-new-ice-bath", "arctic-steel-stainless-steel-cold-plunge-tub"],
  }),

  "arctic-pod-mini-cryotherapy-chamber": detail({
    id: "arctic-pod-mini-cryotherapy-chamber",
    family: "cryo",
    subtitle: "Compact Single-Person Cryotherapy Chamber",
    tagline: "Cryotherapy for centres where floor space is tight.",
    overview: [
      "The Arctic Pod is a compact single-person cryotherapy chamber for centres that want to offer cryotherapy without giving up a large room.",
      "It is operated by trained staff and needs a room with the specified power supply and ventilation. GreenPulse Wellness reviews the site with you before installation.",
    ],
    heading: "Short Exposure to Very Cold Air",
    mechanism: "The chamber surrounds the guest's body with very cold, dry air for a short session controlled by the operator.",
    points: [
      "Short sessions controlled by a trained operator.",
      "A small footprint for compact treatment rooms.",
      "A cold-therapy experience without water immersion.",
    ],
    features: [
      { title: "Compact Footprint", description: "Fits smaller treatment rooms.", iconName: "Layers" },
      { title: "Operator Control", description: "Sessions are set and monitored by trained staff.", iconName: "Sliders" },
    ],
    benefits: [
      { title: "Space-Efficient", description: "Cryotherapy without a large dedicated room.", metric: "Compact" },
      { title: "Dry Cold", description: "Cold therapy without getting wet.", metric: "No Immersion" },
    ],
    specs: [
      { label: "Type", value: "Mini cryotherapy chamber" },
      { label: "Capacity", value: "1 person" },
      { label: "Operation", value: "Trained operator required" },
      { label: "Site needs", value: "Specified power supply and ventilation" },
    ],
    included: ["Cryotherapy chamber", "Operator controls", "User and safety manual"],
    related: ["arctic-cube-cryotherapy-chamber", "arctic-oval-cold-plunge", "cold-plunge-single-round-yg"],
  }),

  "serene-classic-massage-chair": detail({
    id: "serene-classic-massage-chair",
    family: "chair",
    subtitle: "Full-Body Massage Chair",
    tagline: "An everyday massage chair that's simple for anyone to use.",
    overview: [
      "The Serene Classic is a full-body massage chair for homes, lounges and waiting areas. Choose an automatic programme, recline and let the chair do the rest.",
      "It sits between the compact lounge chairs and the premium Serene Elite in the range.",
    ],
    heading: "Full-Body Mechanical Massage",
    mechanism: "Massage rollers and airbags work along the back and body in automatic programmes, while the chair reclines into a relaxed position.",
    points: ["Automatic programmes for easy use.", "Recline for a relaxed position.", "Full-body coverage."],
    features: [
      { title: "Automatic Programmes", description: "Start a full session with one touch.", iconName: "Sliders" },
      { title: "Recline", description: "Lie back into a relaxed position.", iconName: "Armchair" },
    ],
    benefits: [
      { title: "Everyday Relaxation", description: "Unwind after work or training.", metric: "Full Body" },
      { title: "Easy to Use", description: "Simple controls for all ages.", metric: "One Touch" },
    ],
    specs: [
      { label: "Type", value: "Full-body massage chair" },
      { label: "Controls", value: "Automatic programmes" },
    ],
    included: ["Massage chair", "Controller", "User manual"],
    related: ["massage-chair-elite-ms131", "serene-lounge-lite-massage-chair", "serene-360-swivel-massage-chair"],
  }),

  "serene-lounge-lite-massage-chair": detail({
    id: "serene-lounge-lite-massage-chair",
    family: "chair",
    subtitle: "Lounge-Style SL Track Massage Chair",
    tagline: "A massage chair that looks like lounge furniture.",
    overview: [
      "The Serene Lounge Lite is a lounge-style massage chair with an SL track that follows the curve of the back from the neck down.",
      "Its low-profile design looks like lounge furniture, so it fits living rooms, hotel lounges and relaxation areas.",
    ],
    heading: "SL-Track Back Massage",
    mechanism: "Massage rollers travel along an S- and L-shaped track that follows the spine's natural curve and continues under the seat.",
    points: ["SL track follows the back's natural curve.", "A lounge-style design that blends into the room.", "Simple controls."],
    features: [
      { title: "SL Track", description: "Massage from the neck down to the seat.", iconName: "Activity" },
      { title: "Lounge Design", description: "Looks like furniture, not equipment.", iconName: "Armchair" },
    ],
    benefits: [
      { title: "Fits the Room", description: "A low-profile chair for shared spaces.", metric: "Lounge Style" },
      { title: "Back Coverage", description: "Long-track massage along the back.", metric: "SL Track" },
    ],
    specs: [
      { label: "Type", value: "Lounge massage chair" },
      { label: "Track", value: "SL track" },
    ],
    included: ["Massage chair", "Controller", "User manual"],
    related: ["serene-360-swivel-massage-chair", "serene-classic-massage-chair", "massage-chair-mid-range-lion"],
  }),

  "serene-360-swivel-massage-chair": detail({
    id: "serene-360-swivel-massage-chair",
    family: "chair",
    subtitle: "Swivel Lounge Massage Chair",
    tagline: "A relaxing massage in a chair that turns to face the room.",
    overview: [
      "The Serene 360 Swivel combines a relaxing massage with the look of a modern lounge armchair, on a base that turns a full 360°.",
      "It suits living rooms, hotel suites and lounges where the chair needs to look good as furniture.",
    ],
    heading: "Lounge Massage on a Swivel Base",
    mechanism: "Built-in massage works along the back while the swivel base lets you turn to face the room or the view.",
    points: ["Turns a full 360°.", "Armchair styling.", "Relaxing back massage."],
    features: [
      { title: "360° Swivel", description: "Turn to face the room, TV or window.", iconName: "RotateCw" },
      { title: "Armchair Styling", description: "Blends in with lounge furniture.", iconName: "Armchair" },
    ],
    benefits: [
      { title: "Furniture First", description: "A massage chair that looks like an armchair.", metric: "Lounge Style" },
      { title: "Flexible Placement", description: "The swivel base suits open-plan rooms.", metric: "360° Swivel" },
    ],
    specs: [
      { label: "Type", value: "Lounge massage chair" },
      { label: "Base", value: "360° swivel" },
    ],
    included: ["Massage chair", "Controller", "User manual"],
    related: ["serene-lounge-lite-massage-chair", "serene-classic-massage-chair", "massage-chair-elite-ms131"],
  }),

  "pulsewave-restore-air-compression-recovery-system": detail({
    id: "pulsewave-restore-air-compression-recovery-system",
    family: "compression",
    subtitle: "Air Compression Recovery System",
    tagline: "Leg compression recovery that's easy to keep clean between users.",
    overview: [
      "The PulseWave Restore is an air compression recovery system that inflates and releases chambers along the legs in sequence, for a relaxing, massage-like squeeze.",
      "Its removable inner lining can be taken out and washed, which makes it a good fit for gyms and studios where several people use the same system.",
    ],
    heading: "Sequential Air Compression",
    mechanism: "Air chambers in the leg sleeves inflate in sequence from the feet upwards, then release, creating a rhythmic compression massage.",
    points: ["Chambers inflate in sequence from the feet upwards.", "Adjustable modes and pressure.", "Removable lining for easy cleaning."],
    features: [
      { title: "Removable Lining", description: "Take out and wash the inner lining between users.", iconName: "Sparkles" },
      { title: "Sequential Compression", description: "A rhythmic squeeze that moves up the leg.", iconName: "Wind" },
    ],
    benefits: [
      { title: "Hygienic for Shared Use", description: "Washable lining suits gyms and studios.", metric: "Washable" },
      { title: "Relaxing Recovery", description: "A comfortable way to unwind tired legs.", metric: "Air Compression" },
    ],
    specs: [
      { label: "Type", value: "Air compression recovery system" },
      { label: "Lining", value: "Removable, washable" },
    ],
    included: ["Control unit", "Leg sleeves with removable lining", "Charging or power cable", "User manual"],
    related: ["pulsewave-max-8-chamber-air-compression-recovery-system", "compression-boots-dj-sets", "pulsewave-pro-8-air-compression-recovery-system-8-chamber"],
  }),

  "thrum-mini-massage-gun": detail({
    id: "thrum-mini-massage-gun",
    family: "gun",
    subtitle: "Mini Percussion Massage Gun",
    tagline: "A massage gun small enough to go everywhere you train.",
    overview: [
      "The Thrum Mini is a small, light percussion massage gun that goes anywhere. Five interchangeable attachments let you switch between broad and targeted massage.",
      "It is the most portable model in the Thrum range, and a popular gift or retail item.",
    ],
    heading: "Percussive Massage",
    mechanism: "A motor drives the attachment in rapid, short strokes against the muscle for a vibrating, kneading massage.",
    points: ["Rapid percussive strokes relax tight muscles.", "Five attachments for different areas.", "Small enough for a pocket or bag."],
    features: [
      { title: "5 Attachments", description: "Switch heads for broad or targeted massage.", iconName: "Layers" },
      { title: "Mini Size", description: "Light and easy to carry.", iconName: "Zap" },
    ],
    benefits: [
      { title: "Take It Anywhere", description: "Warm up or cool down wherever you train.", metric: "Pocket Size" },
      { title: "Versatile", description: "Five heads for different muscle groups.", metric: "5 Heads" },
    ],
    specs: [
      { label: "Type", value: "Mini handheld massage gun" },
      { label: "Attachments", value: "5" },
    ],
    included: ["Thrum Mini massage gun", "5 attachments", "Charging cable", "User manual"],
    related: ["thrum-mini-sonic-massage-gun", "percussion-gun-jm04sa", "percussion-massager-jm003"],
  }),

  "thrum-mini-sonic-massage-gun": detail({
    id: "thrum-mini-sonic-massage-gun",
    family: "gun",
    subtitle: "Mini Massage Gun with Sonic Head",
    tagline: "Quick, focused muscle relief that fits in your bag.",
    overview: [
      "The Thrum Mini Sonic is a compact handheld massage gun fitted with a sonic head attachment, for quick, targeted massage on the go.",
      "It pairs well with the Thrum Mini and the full-size Thrum guns for gyms, teams and retail.",
    ],
    heading: "Percussive Massage",
    mechanism: "A motor drives the sonic head in rapid, short strokes against the muscle for a vibrating, kneading massage.",
    points: ["Rapid percussive strokes relax tight muscles.", "Sonic head for focused massage.", "Compact and easy to carry."],
    features: [
      { title: "Sonic Head", description: "A dedicated head for focused massage.", iconName: "Zap" },
      { title: "Compact Size", description: "Light and easy to carry.", iconName: "Layers" },
    ],
    benefits: [
      { title: "Quick Relief", description: "Fast, targeted relaxation between sessions.", metric: "Targeted" },
      { title: "Portable", description: "Fits a gym bag or desk drawer.", metric: "Mini Size" },
    ],
    specs: [
      { label: "Type", value: "Mini handheld massage gun" },
      { label: "Attachment", value: "Sonic head" },
    ],
    included: ["Thrum Mini Sonic massage gun", "Sonic head attachment", "Charging cable", "User manual"],
    related: ["thrum-mini-massage-gun", "percussion-gun-jm04sa", "percussion-massager-jm019"],
  }),
};
