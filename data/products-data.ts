import { products, type Product, type ProductId } from "./home";
import { lumaDetails } from "./luma-details";
import { mobilityDetails } from "./mobility-details";
import { deviceDetails } from "./device-details";
import { compressionDetails } from "./compression-details";
import { massageChairDetails } from "./massage-chair-details";
import { hbotDetails } from "./hbot-details";
import { newProductDetails } from "./new-product-details";

export type ProductFeature = {
  title: string;
  description: string;
  iconName?: string;
};

export type ProductBenefit = {
  title: string;
  description: string;
  metric?: string;
};

export type ProductSpecItem = {
  label: string;
  value: string;
};

export type ProductSpecGroup = {
  category: string;
  items: ProductSpecItem[];
};

export type ProductProtocol = {
  recommendedDuration: string;
  frequency: string;
  preparation: string[];
  protocolSteps: { step: string; instruction: string }[];
  contraindications: string[];
};

export type ProductFaq = {
  question: string;
  answer: string;
};

export type ProductDetail = {
  id: ProductId;
  subtitle: string;
  tagline: string;
  overview: string[];
  mechanismOfAction: {
    heading: string;
    description: string;
    points: string[];
  };
  features: ProductFeature[];
  benefits: ProductBenefit[];
  specGroups: ProductSpecGroup[];
  whatsIncluded: string[];
  protocol: ProductProtocol;
  suitableEnvironments: {
    type: string;
    description: string;
  }[];
  faqs: ProductFaq[];
  relatedProductIds: ProductId[];
  /** Search phrases specific to this product, added first to the page's meta keywords. */
  keywords?: string[];
};

export const productDetails: Record<ProductId, ProductDetail> = {
  ...lumaDetails,
  ...mobilityDetails,
  ...deviceDetails,
  ...compressionDetails,
  ...massageChairDetails,
  ...hbotDetails,
  ...newProductDetails,
  "halo-1-infrared-sauna-single-full-spectrum": {
    id: "halo-1-infrared-sauna-single-full-spectrum",
    // Rewritten from the MSTAR catalogue p.4 (MS-011FS), Nov 2026. Earlier unsourced figures (EMF, warm-up time,
    // amps, net weight, interior size, assembly time) and health claims were removed.
    subtitle: "Single-Person Full Spectrum Infrared Sauna",
    tagline: "A 90 × 90 cm hemlock cabin with full-spectrum and carbon heaters, a heated tourmaline floor and 7-colour star lights.",
    overview: [
      "The Halo 1 is a one-person full-spectrum infrared sauna that fits in a 90 × 90 cm footprint and stands 190 cm tall, so it slips into a bedroom corner, home gym or small treatment room without building work.",
      "The cabin is built from Canadian hemlock with an 8 mm tempered glass front. Warmth comes from full-spectrum heaters and carbon heaters with tourmaline stones, and the floor has its own carbon heaters with tourmaline stones to warm your feet.",
      "An LCD control panel with USB and Bluetooth sets the session and plays music through double speakers. An oxygen ionizer, a reading lamp and 7-colour star lights complete the cabin. It draws 1350 W.",
    ],
    mechanismOfAction: {
      heading: "Full-Spectrum Infrared Warmth",
      description: "Full-spectrum and carbon heaters give off infrared warmth that the body absorbs directly, so you sweat at a lower, more comfortable air temperature than in a traditional sauna.",
      points: [
        "Full-spectrum heaters and carbon heaters with tourmaline stones.",
        "Heated floor with carbon heaters and tourmaline stones.",
        "Oxygen ionizer for fresher cabin air.",
      ],
    },
    features: [
      { title: "Full Spectrum + Carbon Heaters", description: "Full-spectrum and carbon heaters with tourmaline stones.", iconName: "Flame" },
      { title: "Heated Tourmaline Floor", description: "Floor carbon heaters with tourmaline stones.", iconName: "Sparkles" },
      { title: "8 mm Tempered Glass", description: "A clear 8 mm tempered glass front.", iconName: "ShieldCheck" },
      { title: "Oxygen Ionizer", description: "Keeps the cabin air feeling fresh.", iconName: "Zap" },
      { title: "7-Colour Star Lights", description: "Ceiling star lights in seven colours, plus a reading lamp.", iconName: "Sun" },
      { title: "LCD Control with Bluetooth", description: "LCD panel with USB and Bluetooth, double speakers.", iconName: "Sliders" },
    ],
    benefits: [
      { title: "Fits a Small Room", description: "A full sauna in a 90 × 90 cm footprint.", metric: "90 × 90 cm" },
      { title: "Relax & Unwind", description: "A calm, warm space with music and coloured light.", metric: "1 Person" },
    ],
    specGroups: [
      {
        category: "Cabin",
        items: [
          { label: "Capacity", value: "1 person" },
          { label: "Dimensions (L × W × H)", value: "90 × 90 × 190 cm" },
          { label: "Gross Weight", value: "100 kg" },
          { label: "Wood", value: "Canadian hemlock" },
          { label: "Glass", value: "8 mm tempered glass" },
        ],
      },
      {
        category: "Heating & Power",
        items: [
          { label: "Heaters", value: "Full-spectrum heaters and carbon heaters with tourmaline stones" },
          { label: "Floor", value: "Carbon heaters with tourmaline stones" },
          { label: "Power", value: "1350 W" },
        ],
      },
      {
        category: "Controls & Comfort",
        items: [
          { label: "Control", value: "LCD control panel with USB and Bluetooth" },
          { label: "Audio", value: "Double speakers" },
          { label: "Lighting", value: "Reading lamp, 7-colour star lights" },
          { label: "Air", value: "Oxygen ionizer" },
        ],
      },
    ],
    whatsIncluded: ["Halo 1 infrared sauna cabin", "LCD control panel", "User manual", "Assembly and testing by our team"],
    protocol: {
      recommendedDuration: "15 to 30 minutes, or as advised",
      frequency: "As advised by your wellness professional",
      preparation: [
        "Preheat the cabin and drink water before your session.",
        "Shower, dry off and place a towel on the bench.",
      ],
      protocolSteps: [
        { step: "Settle", instruction: "Sit back and let the infrared warmth build gradually." },
        { step: "Adjust", instruction: "Set the temperature and timer to a level that feels comfortable." },
        { step: "Cool down", instruction: "Step out slowly, rest, rehydrate and shower." },
      ],
      contraindications: [
        "Infrared saunas are not suitable for everyone. Consult a medical professional first if you are pregnant, have a heart or blood-pressure condition, or take medication that affects heat tolerance, and avoid alcohol before use.",
      ],
    },
    suitableEnvironments: [
      { type: "Apartments & Bedrooms", description: "A compact 90 × 90 cm cabin for a corner or alcove." },
      { type: "Home Gyms & Recovery Rooms", description: "A private heat session after training." },
      { type: "Physio & Wellness Studios", description: "A single-person warm-up or relaxation cabin." },
    ],
    faqs: [
      { question: "How big is the Halo 1?", answer: "90 × 90 cm and 190 cm tall, with room for one person." },
      { question: "How much power does the Halo 1 use?", answer: "It is rated at 1350 W. GreenPulse Wellness confirms the power point with you before delivery." },
      { question: "Does the Halo 1 have a heated floor?", answer: "Yes. The floor has carbon heaters with tourmaline stones." },
      { question: "How do I clean the hemlock wood?", answer: "Sit on a towel, wipe away sweat with a dry cloth after each session and leave the door open to air the cabin. Avoid bleach or harsh chemicals on the wood." },
    ],
    relatedProductIds: ["halo-2-infrared-sauna-2-person-full-spectrum", "arctic-ring-round-cold-plunge", "arctic-cube-cryotherapy-chamber", "pulsewave-max-8-chamber-air-compression-recovery-system"]
  },

  "halo-hybrid-2-infrared-sauna-2-person": {
    id: "halo-hybrid-2-infrared-sauna-2-person",
    // Rewritten from the MSTAR catalogue p.7 (MS-021L, red cedar ceramic with carbon panel heaters), Nov 2026.
    // Earlier unsourced figures and health claims were removed; tourmaline and LED screen are optional per catalogue.
    subtitle: "Two-Person Red Cedar Sauna with Ceramic & Carbon Heaters",
    tagline: "A 120 × 105 cm red cedar cabin that combines ceramic heaters with carbon panels, with Bluetooth audio and an oxygen ionizer.",
    overview: [
      "The Halo Hybrid 2 is a two-person infrared sauna in red cedar that combines two heater types: ceramic heaters for focused warmth and carbon panels for broad, even warmth around the cabin.",
      "It measures 120 × 105 cm and stands 190 cm tall, with an 8 mm tempered glass front. Inside are an oxygen ionizer, a reading lamp and a sound system with USB, MP3, FM radio and Bluetooth. It draws 1750 W.",
      "Options include Canadian hemlock instead of red cedar, a digital or LED-screen control, tourmaline stones, and full-spectrum or magnesium-oxide heaters.",
    ],
    mechanismOfAction: {
      heading: "Ceramic + Carbon Infrared Warmth",
      description: "Ceramic heaters give focused radiant warmth while carbon panels spread gentle infrared warmth across the cabin, so you sweat at a comfortable air temperature.",
      points: ["Ceramic heaters for focused warmth.", "Carbon panels for even, all-round warmth.", "Oxygen ionizer for fresher cabin air."],
    },
    features: [
      { title: "Ceramic + Carbon Heaters", description: "Two heater types in one cabin.", iconName: "Flame" },
      { title: "Red Cedar Cabin", description: "Red cedar as shown; Canadian hemlock available.", iconName: "Trees" },
      { title: "8 mm Tempered Glass", description: "A clear 8 mm tempered glass front.", iconName: "ShieldCheck" },
      { title: "Bluetooth Audio", description: "USB, MP3, FM radio and Bluetooth.", iconName: "Speaker" },
      { title: "Oxygen Ionizer", description: "Keeps the cabin air feeling fresh.", iconName: "Zap" },
    ],
    benefits: [
      { title: "Room for Two", description: "Share a session with a partner or client.", metric: "2 Persons" },
      { title: "Two Kinds of Warmth", description: "Focused ceramic heat plus even carbon-panel warmth.", metric: "Hybrid" },
    ],
    specGroups: [
      {
        category: "Cabin",
        items: [
          { label: "Capacity", value: "2 persons" },
          { label: "Dimensions (L × W × H)", value: "120 × 105 × 190 cm" },
          { label: "Gross Weight", value: "150 kg" },
          { label: "Wood", value: "Red cedar (Canadian hemlock optional)" },
          { label: "Glass", value: "8 mm tempered glass" },
        ],
      },
      {
        category: "Heating & Power",
        items: [
          { label: "Heaters", value: "Ceramic heaters and carbon panels" },
          { label: "Optional Heaters", value: "Full spectrum or magnesium-oxide heaters" },
          { label: "Power", value: "1750 W" },
        ],
      },
      {
        category: "Controls & Comfort",
        items: [
          { label: "Control", value: "Digital control (LED screen control optional)" },
          { label: "Audio", value: "USB, MP3, FM radio, Bluetooth" },
          { label: "Lighting", value: "Reading lamp" },
          { label: "Air", value: "Oxygen ionizer" },
          { label: "Options", value: "Tourmaline stones" },
        ],
      },
    ],
    whatsIncluded: ["Halo Hybrid 2 infrared sauna cabin", "Control panel", "User manual", "Assembly and testing by our team"],
    protocol: {
      recommendedDuration: "15 to 30 minutes, or as advised",
      frequency: "As advised by your wellness professional",
      preparation: [
        "Preheat the cabin and drink water before your session.",
        "Shower, dry off and place a towel on the bench.",
      ],
      protocolSteps: [
        { step: "Settle", instruction: "Sit back and let the infrared warmth build gradually." },
        { step: "Adjust", instruction: "Set the temperature and timer to a level that feels comfortable." },
        { step: "Cool down", instruction: "Step out slowly, rest, rehydrate and shower." },
      ],
      contraindications: [
        "Infrared saunas are not suitable for everyone. Consult a medical professional first if you are pregnant, have a heart or blood-pressure condition, or take medication that affects heat tolerance, and avoid alcohol before use.",
      ],
    },
    suitableEnvironments: [
      { type: "Private Residences", description: "A sauna for two in a spare room or home gym." },
      { type: "Spas & Wellness Studios", description: "A warm red cedar cabin for couples or guests." },
      { type: "Hotels & Serviced Apartments", description: "An in-suite wellness amenity." },
    ],
    faqs: [
      { question: "What is a hybrid infrared sauna?", answer: "One that uses two heater types. The Halo Hybrid 2 combines ceramic heaters for focused warmth with carbon panels for even warmth across the cabin." },
      { question: "How big is the Halo Hybrid 2?", answer: "120 × 105 cm and 190 cm tall, with room for two people." },
      { question: "Is it available in hemlock?", answer: "Yes. It is shown in red cedar, and Canadian hemlock is available as an option." },
      { question: "How much power does it use?", answer: "It is rated at 1750 W. GreenPulse Wellness confirms the power point with you before delivery." },
    ],
    relatedProductIds: [
      "halo-2-infrared-sauna-2-person-full-spectrum",
      "halo-3-infrared-sauna-3-person-full-spectrum",
      "arctic-ring-round-cold-plunge",
      "pulsewave-max-8-chamber-air-compression-recovery-system",
    ]
  },

  "halo-3-infrared-sauna-3-person-full-spectrum": {
    id: "halo-3-infrared-sauna-3-person-full-spectrum",
    // Rewritten from the MSTAR catalogue p.9 (MS-031PB, carbon panel + full spectrum quartz), Nov 2026. Earlier
    // unsourced figures, the tourmaline floor (not in the catalogue) and health claims were removed.
    subtitle: "Three-Person Carbon Panel & Full-Spectrum Quartz Sauna",
    tagline: "A 150 × 120 cm hemlock cabin for three, combining carbon panels with full-spectrum quartz heaters.",
    overview: [
      "The Halo 3 is a three-person infrared sauna that combines far-infrared carbon panels with full-spectrum quartz heaters. It measures 150 × 120 cm and stands 190 cm tall, with room for three adults on the bench.",
      "The cabin is Canadian hemlock (red cedar optional) with an 8 mm tempered glass front. Inside are a digital control, double speakers with USB, MP3, FM radio and Bluetooth, an oxygen ionizer and a reading lamp. It draws 2100 W.",
      "Starlight and a chromotherapy lamp are available as options.",
    ],
    mechanismOfAction: {
      heading: "Carbon + Full-Spectrum Quartz Warmth",
      description: "Carbon panels spread gentle far-infrared warmth around the cabin while full-spectrum quartz heaters add stronger, focused warmth, so a group can sweat at a comfortable air temperature.",
      points: ["Far-infrared carbon panels.", "Full-spectrum quartz heaters.", "Oxygen ionizer for fresher cabin air."],
    },
    features: [
      { title: "Carbon + Quartz Heaters", description: "Carbon panels plus full-spectrum quartz heaters.", iconName: "Flame" },
      { title: "Room for Three", description: "A 150 × 120 cm cabin.", iconName: "Users" },
      { title: "8 mm Tempered Glass", description: "A clear 8 mm tempered glass front.", iconName: "ShieldCheck" },
      { title: "Double Speakers", description: "USB, MP3, FM radio and Bluetooth.", iconName: "Speaker" },
      { title: "Oxygen Ionizer", description: "Keeps the cabin air feeling fresh.", iconName: "Zap" },
    ],
    benefits: [
      { title: "Share a Session", description: "Room for three adults.", metric: "3 Persons" },
      { title: "Two Kinds of Warmth", description: "Even carbon warmth plus full-spectrum quartz.", metric: "Combined" },
    ],
    specGroups: [
      {
        category: "Cabin",
        items: [
          { label: "Capacity", value: "3 persons" },
          { label: "Dimensions (L × W × H)", value: "150 × 120 × 190 cm" },
          { label: "Gross Weight", value: "153 kg" },
          { label: "Wood", value: "Canadian hemlock (red cedar optional)" },
          { label: "Glass", value: "8 mm tempered glass" },
        ],
      },
      {
        category: "Heating & Power",
        items: [
          { label: "Heaters", value: "Infrared carbon panels and full-spectrum quartz heaters" },
          { label: "Power", value: "2100 W" },
        ],
      },
      {
        category: "Controls & Comfort",
        items: [
          { label: "Control", value: "Digital control" },
          { label: "Audio", value: "Double speakers; USB, MP3, FM radio, Bluetooth" },
          { label: "Lighting", value: "Reading lamp (starlight and chromotherapy lamp optional)" },
          { label: "Air", value: "Oxygen ionizer" },
        ],
      },
    ],
    whatsIncluded: ["Halo 3 infrared sauna cabin", "Digital control panel", "User manual", "Assembly and testing by our team"],
    protocol: {
      recommendedDuration: "15 to 30 minutes, or as advised",
      frequency: "As advised by your wellness professional",
      preparation: [
        "Preheat the cabin and drink water before your session.",
        "Shower, dry off and place a towel on the bench.",
      ],
      protocolSteps: [
        { step: "Settle", instruction: "Sit back and let the infrared warmth build gradually." },
        { step: "Adjust", instruction: "Set the temperature and timer to a level that feels comfortable." },
        { step: "Cool down", instruction: "Step out slowly, rest, rehydrate and shower." },
      ],
      contraindications: [
        "Infrared saunas are not suitable for everyone. Consult a medical professional first if you are pregnant, have a heart or blood-pressure condition, or take medication that affects heat tolerance, and avoid alcohol before use.",
      ],
    },
    suitableEnvironments: [
      { type: "Gyms & Recovery Studios", description: "A shared heat cabin for members." },
      { type: "Spas & Hotels", description: "A group sauna for guests." },
      { type: "Family Homes & Villas", description: "Room for the whole household." },
    ],
    faqs: [
      { question: "How many people fit in the Halo 3?", answer: "Three adults. The cabin measures 150 × 120 cm and 190 cm tall." },
      { question: "What heaters does the Halo 3 use?", answer: "Far-infrared carbon panels combined with full-spectrum quartz heaters." },
      { question: "How much power does the Halo 3 use?", answer: "It is rated at 2100 W. GreenPulse Wellness confirms the power point with you before delivery." },
      { question: "Is it available in red cedar?", answer: "Yes. It comes in Canadian hemlock, with red cedar as an option." },
    ],
    relatedProductIds: ["halo-2-infrared-sauna-2-person-full-spectrum", "halo-1-infrared-sauna-single-full-spectrum", "arctic-ring-round-cold-plunge", "arctic-cube-cryotherapy-chamber"]
  },

  "infrared-sauna-group-combination-mstar": {
    id: "infrared-sauna-group-combination-mstar",
    subtitle: "Three-Person Luxury Hybrid Quartz & Carbon Infrared Sauna",
    tagline: "Spacious 150 × 120 cm luxury cabin combining full-spectrum quartz heaters with wide-coverage carbon panels, red cedar craftsmanship, and starlight chromotherapy.",
    overview: [
      "The Halo Hybrid 3 is an extra-wide three-person thermal sanctuary engineered for luxury residences, commercial wellness lounges, athletic clubs, and health resorts. Measuring 150 cm wide, 120 cm deep, and 190 cm high with a gross crated weight of 153 kg, this unit delivers the ultimate multi-person infrared session with generous legroom and shoulder clearance.",
      "At the core of the Hybrid 3 is an advanced dual-system heating matrix combining high-intensity full-spectrum quartz emitters with large-format far-infrared carbon fiber wall panels. The quartz elements penetrate deep into tight lumbar muscles and spinal joints within seconds of turning on, while the low-EMF carbon panels blanket the entire interior in a smooth, continuous far-infrared field (drawing 2100 Watts on a standard single-phase 220V–240V line).",
      "Milled from premium Hemlock or Western Red Cedar with 8 mm architectural tempered glass, the cabin provides exceptional acoustic quiet and thermal efficiency. The floor is lined with carbon heating elements beneath natural tourmaline mineral stones, warming bare feet and releasing negative ions throughout your sweat session.",
      "Every detail is turnkey: an intuitive digital control interface allows exact temperature and time calibration, supported by an on-board oxygen ionizer, warm interior reading light, a 7-color ceiling starlight chromotherapy array, and a high-fidelity stereo sound system with Bluetooth, USB, MP3, and FM radio."
    ],
    mechanismOfAction: {
      heading: "Quartz-Carbon Dual Wave Radiance & Negative Ion Airflow",
      description: "Combining high-intensity full-spectrum quartz tubes with wide-area carbon wall panels generates a comprehensive infrared spectrum (near, mid, and far) that elevates core body temperature safely and effectively.",
      points: [
        "Quartz Near & Mid-Infrared Transmission: Fast-acting quartz emitters transmit near and mid wavelengths that penetrate up to 5 cm into muscle tissue and joint capsules.",
        "Carbon Far-Infrared Surround: Large-format carbon wall panels emit steady 7 to 14 micron far-infrared waves that warm your entire body evenly without harsh hot spots.",
        "Deep Tissue Hyperthermia: Gently raises internal core body temperature, triggering deep cellular perspiration at comfortable ambient temperatures between 45°C and 65°C.",
        "Tourmaline Plantar Warmth: Carbon-heated tourmaline stones stimulate sole reflex points, encouraging circulation from the feet back toward the core.",
        "Oxygen Ion Air Purification: An active negative ion generator continuously refreshes the air, preventing stuffiness and supporting deep, comfortable breathing."
      ]
    },
    features: [
      {
        title: "Hybrid Quartz & Carbon Heating",
        description: "High-intensity full-spectrum quartz tubes paired with low-EMF carbon panels deliver both focused deep heat and wide ambient warmth.",
        iconName: "Flame"
      },
      {
        title: "Generous 3-Person Capacity",
        description: "150 cm wide cabin allows three adults to sit comfortably or two users to stretch out with legs elevated on the bench.",
        iconName: "Users"
      },
      {
        title: "8 mm Tempered Architectural Glass",
        description: "Full-height tempered safety glass front provides superior insulation, modern aesthetics, and open room views.",
        iconName: "ShieldCheck"
      },
      {
        title: "Tourmaline Stone Heated Floor",
        description: "Carbon heating panels warm embedded tourmaline mineral stones, soothing tired feet and releasing negative ions.",
        iconName: "Sparkles"
      },
      {
        title: "Integrated Oxygen Ionizer",
        description: "Continuously cleanses internal cabin air, removing sweat odors and allergens so breathing remains light and clear.",
        iconName: "Zap"
      },
      {
        title: "7-Color Ceiling Starlight System",
        description: "Built-in ceiling fiber-optic starlight system provides chromotherapy lighting in 7 customizable color modes.",
        iconName: "Sun"
      },
      {
        title: "Bluetooth & USB Stereo Audio",
        description: "Dual ceiling-mounted high-fidelity speakers connect to your smartphone or tablet for streaming music or podcasts.",
        iconName: "Speaker"
      },
      {
        title: "Digital Interior Control Keypad",
        description: "Clear digital display gives you direct control over temperature presets, countdown timer, and lighting inside the cabin.",
        iconName: "Sliders"
      }
    ],
    benefits: [
      {
        title: "Maximum Full-Body Detoxification",
        description: "Heavy, cellular-level sweating helps flush out stored environmental chemicals, heavy metal traces, and metabolic residue.",
        metric: "Heavy Sweat Flush"
      },
      {
        title: "Accelerated Caloric Burn",
        description: "The body expends substantial energy to cool itself down, burning 400 to 600 calories during an intensive 40-minute session.",
        metric: "400–600 kcal / session"
      },
      {
        title: "Skin Radiance & Cellulite Smoothing",
        description: "Enhanced blood flow brings nutrients to the dermal layer, supporting natural collagen repair and smoothing uneven skin texture.",
        metric: "Dermal Elasticity"
      },
      {
        title: "Cardiovascular Circulation & Pressure",
        description: "Thermal dilation expands blood vessels, lowering vascular resistance and providing a gentle, passive cardiac workout.",
        metric: "Arterial Flow"
      },
      {
        title: "Relieves Joint Stiffness & Back Aches",
        description: "Direct quartz radiant heat soothes deep lumbar soreness, hip stiffness, and tight tendons for faster post-workout recovery.",
        metric: "Joint & Spine Relief"
      },
      {
        title: "Promotes Restorative Deep Sleep",
        description: "Calms sympathetic stress responses and prompts natural sleep hormone release as your core cools down post-session.",
        metric: "Deeper Slow-Wave Sleep"
      },
      {
        title: "Boosts Immune Defenses",
        description: "Simulates the body's natural fever response to activate white blood cells, strengthening immune resistance against seasonal bugs.",
        metric: "Immune System Boost"
      }
    ],
    specGroups: [
      {
        category: "Dimensions & Capacity",
        items: [
          { label: "Capacity", value: "3 Persons (Extra-wide contoured bench)" },
          { label: "Exterior Dimensions", value: "150 cm (L) × 120 cm (W) × 190 cm (H) / 59.1″ × 47.2″ × 74.8″" },
          { label: "Interior Footprint", value: "142 cm (L) × 112 cm (W) × 178 cm (H)" },
          { label: "Gross Weight (G.W)", value: "153 kg (Crated) / Net Weight: ~135 kg" },
          { label: "Glass Construction", value: "8 mm Heavy Tempered Safety Glass" },
          { label: "Timber Options", value: "Western Red Cedar or Hemlock (Tongue & Groove)" }
        ]
      },
      {
        category: "Electrical & Heating System",
        items: [
          { label: "Power Consumption", value: "2100 Watts" },
          { label: "Operating Voltage", value: "220–240 V AC / 50–60 Hz (~9.1 Amps)" },
          { label: "Plug Requirement", value: "Standard single-phase 16A 3-pin earthed wall socket" },
          { label: "Heating Array", value: "Full-spectrum quartz combine heaters + carbon fiber wall panels" },
          { label: "Floor System", value: "Under-floor carbon heaters with natural tourmaline stones" },
          { label: "Operating Temperature", value: "20°C to 65°C (68°F to 149°F)" },
          { label: "Warm-Up Time", value: "15 to 20 minutes to reach 50°C" },
          { label: "EMF Rating", value: "Shielded ultra-low EMF (< 2.0 mG at seated position)" }
        ]
      },
      {
        category: "Lighting, Controls & Audio",
        items: [
          { label: "Control Console", value: "Digital interior keypad with timer and temperature presets" },
          { label: "Air System", value: "Built-in negative ion oxygen ionizer" },
          { label: "Chromotherapy", value: "7-color LED ceiling starlight system" },
          { label: "Reading Light", value: "Warm interior reading lamp" },
          { label: "Audio System", value: "Dual ceiling speakers with Bluetooth, USB, MP3, and FM radio" }
        ]
      },
      {
        category: "Assembly",
        items: [
          { label: "Assembly Type", value: "Modular tongue-and-groove buckle-latch system" },
        ]
      }
    ],
    whatsIncluded: [
      "Prefabricated modular Western Red Cedar or Hemlock panels with built-in heaters",
      "8 mm heavy tempered safety glass door and side panels with magnetic latch",
      "Full spectrum quartz and carbon heating elements with pre-wired harnesses",
      "Floor heating panel embedded with natural tourmaline mineral stones",
      "Digital interior LED control console",
      "Fresh air negative ion oxygen ionizer module",
      "7-color ceiling starlight chromotherapy lighting package",
      "Twin ceiling-mounted audio speakers with Bluetooth and USB receiver",
      "Warm soft-white interior reading light",
      "Assembly hardware pack, grounded power lead, and illustrated step-by-step setup guide"
    ],
    protocol: {
      recommendedDuration: "30 to 45 minutes",
      frequency: "3 to 5 sessions per week",
      preparation: [
        "Drink 500 to 600 ml of fresh water or electrolyte water 30 minutes before entering.",
        "Turn the sauna on 15 to 20 minutes before use, setting the temperature to 50°C–55°C.",
        "Take a quick warm shower and dry off thoroughly.",
        "Place clean cotton towels across the bench and floor to absorb sweat and protect the wood."
      ],
      protocolSteps: [
        {
          step: "Phase 1: Entry & Acclimatization (Minutes 0–10)",
          instruction: "Step inside at 48°C–50°C. Settle onto the wide bench, rest your bare feet on the tourmaline floor stones, and let the gentle radiant heat begin warming your muscles."
        },
        {
          step: "Phase 2: Heavy Core Sweating (Minutes 10–35)",
          instruction: "As the cabin reaches 55°C–62°C, full-body sweating begins. Breathe deeply with the oxygen ionizer active. Connect your phone to stream calming audio."
        },
        {
          step: "Phase 3: Exit & Rehydrate (Minutes 35–45)",
          instruction: "Exit the cabin, wrap in a towel, and sit quietly at room temperature for 10 minutes. Follow with a lukewarm shower and drink another 500 ml of water."
        }
      ],
      contraindications: [
        "Severe uncontrolled hypertension or heart failure without physician approval.",
        "Pregnancy (thermal therapy should always be cleared by an obstetrician first).",
        "Active fevers, viral infections, or acute joint inflammation.",
        "Alcohol consumption within 6 hours of use."
      ]
    },
    suitableEnvironments: [
      {
        type: "Commercial Recovery Centers & Spas",
        description: "Spacious 3-person capacity maximizes revenue with companion or small group recovery sessions."
      },
      {
        type: "Luxury Residential Villas",
        description: "Premium large-format sauna where family members can relax together or individuals can stretch out fully."
      },
      {
        type: "Sports Teams & Athletic Clubs",
        description: "Post-training recovery station designed to handle multiple athletes after intensive field or gym sessions."
      },
      {
        type: "Contrast Therapy Suites",
        description: "Serves as the high-capacity thermal anchor alongside commercial cold plunge pools."
      }
    ],
    faqs: [
      {
        question: "Can three adults sit comfortably in the Halo Hybrid 3?",
        answer: "Yes. With a bench width of 150 cm and cabin depth of 120 cm, three adults can sit side-by-side with plenty of elbow and leg room."
      },
      {
        question: "What is the difference between quartz combine and standard infrared?",
        answer: "Standard infrared relies solely on carbon panels. The quartz combine system adds high-intensity full-spectrum quartz tubes that warm up immediately and penetrate deeper into dense muscle tissue, providing faster relief alongside the surround-warmth of carbon panels."
      },
      {
        question: "Does the 2100 W power consumption require special electrical installation?",
        answer: "No. At 2100 Watts on 220V–240V power, the unit draws approximately 9.1 Amps. It runs safely on a standard single-phase 16A domestic circuit without needing three-phase power."
      },
      {
        question: "How do the tourmaline floor stones help during sessions?",
        answer: "Tourmaline stones emit gentle negative ions and radiant warmth when heated from underneath. Resting your bare feet on them warms your soles, relieves plantar foot tension, and stimulates blood circulation from your lower extremities."
      },
      {
        question: "How do I clean and sanitize the cabin between multiple users?",
        answer: "Always require guests to sit on cotton towels. After each session, wipe the bench and glass with an alcohol-free botanical disinfectant spray, and leave the door open for 5 to 10 minutes to allow the oxygen ionizer to clear the air."
      },
      {
        question: "How long does it take to assemble?",
        answer: "The pre-fabricated wall, floor, and roof panels connect via a built-in buckle latch system. Two adults can assemble the complete cabin in approximately 60 to 90 minutes using standard hand tools."
      }
    ],
    relatedProductIds: ["halo-3-infrared-sauna-3-person-full-spectrum", "halo-2-infrared-sauna-2-person-full-spectrum", "arctic-ring-round-cold-plunge", "arctic-cube-cryotherapy-chamber"]
  },








  "arctic-ring-round-cold-plunge": {
    id: "arctic-ring-round-cold-plunge",
    subtitle: "Round Single-Person Cold Plunge Ice Bath",
    tagline: "A compact round ice bath with a 304 stainless steel tub, built-in 0.8 HP chiller and circulation filtration, cooling to 3 °C for indoor or outdoor spaces.",
    overview: [
      "The Arctic Ring is a single-person round cold plunge designed for gyms, spas, recovery studios and homes that want a dedicated cold-immersion station without a large footprint. The exterior measures 90 cm across and 75 cm high, with an interior of 82 cm across and 59 cm deep.",
      "The tub is lined with 304 stainless steel, and a waterproofed fabric cover keeps the water clean between sessions. A built-in 0.8 HP water chiller can bring the water down to 3 °C (37.4 °F), and a circulation and filtration system keeps the water moving.",
      "It is a plug-and-plunge unit suited to both indoor and outdoor installation. The exterior is PS board, finished with vertical panels and a regulation barrel hoop.",
    ],
    mechanismOfAction: {
      heading: "Chilled, Filtered Water Immersion",
      description: "The Arctic Ring holds a body of water at a set cold temperature using its built-in chiller, while the circulation and filtration system keeps the water moving and clean between sessions.",
      points: [
        "Built-in 0.8 HP water chiller cools the water down to 3 °C (37.4 °F).",
        "Circulation filtration keeps water moving through the filter between uses.",
        "A 304 stainless steel interior gives a smooth, durable, easy-to-clean surface.",
        "A waterproofed fabric cover protects the water when the tub is not in use.",
      ],
    },
    features: [
      { title: "Temperature Control", description: "Cools the water down to 3 °C (37.4 °F) with the built-in 0.8 HP chiller.", iconName: "ThermometerSnowflake" },
      { title: "Indoor or Outdoor Use", description: "Suitable for installation indoors in a studio or outdoors in a garden or courtyard.", iconName: "Wind" },
      { title: "Circulation Filtration", description: "Water circulation and filtration system keeps the water moving.", iconName: "Sparkles" },
      { title: "Plug & Plunge", description: "Plug-and-use operation with no complicated installation.", iconName: "Zap" },
      { title: "Long-Lasting Tub", description: "304 stainless steel interior and regulation barrel hoops built for extended use.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Post-Training Recovery Routine", description: "A dedicated cold-immersion station that supports a recovery routine after exercise.", metric: "Cold Immersion" },
      { title: "Compact Footprint", description: "A 90 × 75 cm round body fits studios, wellness corners and home spaces.", metric: "Ø 90 cm" },
      { title: "Easy Daily Care", description: "Stainless steel interior and fabric cover make routine cleaning simple.", metric: "304 Stainless" },
    ],
    specGroups: [
      {
        category: "Primary Specifications",
        items: [
          { label: "Capacity", value: "1 person" },
          { label: "Water Chiller", value: "0.8 HP" },
          { label: "Lowest Water Temperature", value: "3 °C (37.4 °F)" },
          { label: "Filtration", value: "Circulation filtration system" },
          { label: "Installation", value: "Indoor or outdoor, plug & plunge" },
        ],
      },
      {
        category: "Dimensions & Build",
        items: [
          { label: "Exterior Dimensions", value: "90 × 75 cm (diameter × height)" },
          { label: "Interior Dimensions", value: "82 × 59 cm (diameter × depth)" },
          { label: "Interior Material", value: "304 stainless steel tub" },
          { label: "Exterior Material", value: "PS board with regulation barrel hoop" },
          { label: "Cover", value: "Waterproofed fabric cover" },
        ],
      },
    ],
    whatsIncluded: [
      "Round ice bath tub with 304 stainless steel interior",
      "Built-in 0.8 HP water chiller",
      "Circulation filtration system",
      "Waterproofed fabric cover",
    ],
    protocol: {
      recommendedDuration: "As advised by your wellness professional",
      frequency: "Per your recovery programme",
      preparation: [
        "Check the water level and confirm the chiller has reached the set temperature.",
        "Make sure the unit is on a level surface with a suitable power supply.",
      ],
      protocolSteps: [
        { step: "Prepare", instruction: "Fill the tub, switch on the chiller and let the water reach the desired temperature." },
        { step: "Immerse", instruction: "Enter slowly and stay for the time recommended by your wellness professional." },
        { step: "Finish", instruction: "Exit carefully, warm up gradually, and cover the tub after use." },
      ],
      contraindications: [
        "Cold-water immersion is not suitable for everyone. Consult a medical professional first, especially if you have a heart or circulation condition.",
      ],
    },
    suitableEnvironments: [
      { type: "Gyms & Sports Centres", description: "A compact cold station beside training and recovery areas." },
      { type: "Spas & Wellness Centres", description: "A single-person plunge for contrast and recovery rituals." },
      { type: "Private Residences", description: "A round, self-contained cold plunge for home use, indoors or outdoors." },
    ],
    faqs: [
      { question: "How cold can the water get?", answer: "The built-in 0.8 HP chiller cools the water down to 3 °C (37.4 °F)." },
      { question: "Can it be used outdoors?", answer: "Yes. The Arctic Ring is suitable for both indoor and outdoor installation." },
      { question: "How many people can use it at once?", answer: "It is a single-person ice bath." },
    ],
    relatedProductIds: ["cold-plunge-tub-new-ice-bath", "arctic-flex-foldable-cold-plunge", "arctic-cube-cryotherapy-chamber"],
  },

  "cold-plunge-tub-new-ice-bath": {
    id: "cold-plunge-tub-new-ice-bath",
    subtitle: "Full-Size Composite Cold Plunge Tub",
    tagline: "A one-piece CNC-machined composite tub with purpose-designed joints, two-stage filtration and a safety drain, paired with a high-power chiller.",
    overview: [
      "The Arctic Tub is a full-size cold plunge designed as a flexible, powerful combination paired with the most powerful chiller in the range. The setup is simple and intelligent, built to deliver a smooth, cloud-like ice bath experience.",
      "The shell is a one-piece, CNC-machined composite tub made with custom-designed parts and a purpose-designed joint, and an integrated top filter housing makes filter replacement fast and easy.",
      "Water circulation is improved by purpose-designed water nozzles and return water ports, backed by a two-stage filtration system. The tub integrates a safety drain and bathtub design.",
    ],
    mechanismOfAction: {
      heading: "Circulated, Two-Stage Filtered Cold Water",
      description: "The Arctic Tub keeps chilled water circulating through purpose-designed nozzles and return ports, and passes it through a two-stage filtration system housed in the top of the unit.",
      points: [
        "Purpose-designed water nozzles and return ports improve circulation through the tub.",
        "Two-stage filtration keeps the water clean between sessions.",
        "An integrated top filter housing makes filter changes quick and simple.",
        "A safety drain is integrated into the tub design.",
      ],
    },
    features: [
      { title: "One-Piece Composite Shell", description: "Built from composite material as a one-piece CNC-machined shell.", iconName: "Layers" },
      { title: "Purpose-Designed Joint", description: "Custom-designed parts and a dedicated joint for a solid one-piece shell.", iconName: "ShieldCheck" },
      { title: "Integrated Top Filter Housing", description: "Fast and easy filter replacement from the top of the unit.", iconName: "Sliders" },
      { title: "Nozzles & Return Ports", description: "Water nozzles and return water ports are designed to enhance circulation.", iconName: "Wind" },
      { title: "Two-Stage Filtration", description: "A two-stage filtration system keeps the water clean.", iconName: "Sparkles" },
      { title: "Safety Drain", description: "Integrates a safety drain and bathtub design.", iconName: "Award" },
    ],
    benefits: [
      { title: "Roomy Full-Size Tub", description: "Up to 483 litres of capacity in a 170 × 80 cm footprint.", metric: "Up to 483 L" },
      { title: "Easy Filter Care", description: "Top-mounted filter housing speeds up routine maintenance.", metric: "Quick Swap" },
      { title: "Built for Commercial Spaces", description: "Composite one-piece shell and safety drain suit gyms, spas and recovery centres.", metric: "Durable Shell" },
    ],
    specGroups: [
      {
        category: "Tub Options",
        items: [
          { label: "Option 1 Capacity", value: "127.6 gal (483 L)" },
          { label: "Option 1 Dimensions", value: "170 × 80 × 66 cm (66.9 × 31.1 × 26 in)" },
          { label: "Option 2 Capacity", value: "111.2 gal (421 L)" },
          { label: "Option 2 Dimensions", value: "170 × 80 × 60 cm (66.9 × 31.1 × 24 in)" },
          { label: "Material", value: "Acrylic + fibre + resin composite" },
        ],
      },
      {
        category: "Filtration & Safety",
        items: [
          { label: "Filtration", value: "Two-stage filtration system" },
          { label: "Filter Housing", value: "Integrated top filter housing" },
          { label: "Circulation", value: "Water nozzles and return water ports" },
          { label: "Drain", value: "Safety drain" },
        ],
      },
    ],
    whatsIncluded: [
      "One-piece composite tub",
      "Chiller unit (the most powerful chiller in the range)",
      "Integrated top filter housing with two-stage filtration",
      "Water nozzles and return water ports",
      "Safety drain",
    ],
    protocol: {
      recommendedDuration: "As advised by your wellness professional",
      frequency: "Per your recovery programme",
      preparation: [
        "Confirm the water level and that the chiller has reached the set temperature.",
        "Check the filter housing and make sure the area around the tub is dry and non-slip.",
      ],
      protocolSteps: [
        { step: "Prepare", instruction: "Fill the tub, start the chiller and let the water settle at the desired temperature." },
        { step: "Immerse", instruction: "Enter slowly and stay for the time recommended by your wellness professional." },
        { step: "Finish", instruction: "Exit carefully, warm up gradually and let the filtration run as needed." },
      ],
      contraindications: [
        "Cold-water immersion is not suitable for everyone. Consult a medical professional first, especially if you have a heart or circulation condition.",
      ],
    },
    suitableEnvironments: [
      { type: "Gyms & Sports Teams", description: "A full-size plunge for training and recovery blocks." },
      { type: "Spas & Longevity Centres", description: "A premium contrast-therapy station alongside saunas." },
      { type: "Private Residences", description: "A durable one-piece tub for dedicated home recovery rooms." },
    ],
    faqs: [
      { question: "What sizes are available?", answer: "Two tub options: 483 L at 170 × 80 × 66 cm, and 421 L at 170 × 80 × 60 cm." },
      { question: "What is the tub made of?", answer: "A one-piece, CNC-machined composite shell made from acrylic, fibre and resin." },
      { question: "How is the water kept clean?", answer: "A two-stage filtration system with an integrated top filter housing makes replacement quick and easy." },
    ],
    relatedProductIds: ["arctic-ring-round-cold-plunge", "arctic-flex-foldable-cold-plunge", "arctic-cube-cryotherapy-chamber"],
  },

  "arctic-zero-mini-cryotherapy-chamber": {
    id: "arctic-zero-mini-cryotherapy-chamber",
    subtitle: "Compact Automated Cryosauna",
    tagline: "A fully automated cryosauna that needs no assembly, with a 7\" touch screen, a 1 m² footprint and an operating range of −110 to −180 °C.",
    overview: [
      "The Arctic Zero is a compact cryosauna built for centres that want to offer cryotherapy in a small space. It has a footprint of about 1 square metre, with overall dimensions of roughly 176 cm high, 112 cm long and 95 cm wide, and it does not require assembly.",
      "Operation is fully automated to help prevent human error, controlled from a 7\" touch screen with intuitive operation. An electric elevator adjusts the customer's position in the cabin, and the unit connects over Wi-Fi or LAN for remote maintenance and software updates.",
      "The Arctic Zero runs at −110 to −180 °C with a pre-cooling time of up to 5 minutes. Liquid nitrogen can be supplied from a pressurised tank or a non-pressurised Dewar.",
    ],
    mechanismOfAction: {
      heading: "Automated Liquid-Nitrogen Cold Exposure",
      description: "The cryosauna cools its cabin using liquid nitrogen, pre-cooling in up to 5 minutes and running short sessions under automated control.",
      points: [
        "Operating temperature range of −110 to −180 °C.",
        "Pre-cooling to −100 °C uses about 3.25 litres of liquid nitrogen.",
        "A 3-minute session uses about 2.48 litres of liquid nitrogen.",
        "Fully automated operation helps prevent human error.",
      ],
    },
    features: [
      { title: "No Assembly Required", description: "Delivered ready to install, with a compact 1 m² footprint.", iconName: "Maximize" },
      { title: "7\" Touch Screen", description: "Intuitive operation from a 7\" touch screen with Wi-Fi / LAN connectivity.", iconName: "Monitor" },
      { title: "Fully Automated", description: "Automated operation is designed to prevent human error.", iconName: "Sliders" },
      { title: "Electric Elevator", description: "An electric elevator adjusts the customer's position in the cabin.", iconName: "Move" },
      { title: "Remote Support", description: "Remote maintenance and software updates over Wi-Fi / LAN.", iconName: "Smartphone" },
      { title: "Built-In Safety", description: "Nitrogen overflow and level sensors, open-door sensor, pressure release valve and emergency stop.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Small Footprint", description: "Fits a treatment room with a footprint of about 1 m².", metric: "1 m²" },
      { title: "Quick to Start", description: "Pre-cooling takes 5 minutes at most.", metric: "≤ 5 min" },
      { title: "Operator Training", description: "Operator training is provided as part of your project.", metric: "Training Included" },
    ],
    specGroups: [
      {
        category: "Performance & Power",
        items: [
          { label: "Product Type", value: "Cryosauna" },
          { label: "Operating Temperature", value: "−110 to −180 °C" },
          { label: "Pre-Cooling Time", value: "5 minutes maximum" },
          { label: "Power Requirement", value: "1.5 kW" },
          { label: "Display", value: "7\" touch screen" },
          { label: "Connectivity", value: "Wi-Fi / LAN" },
        ],
      },
      {
        category: "Dimensions",
        items: [
          { label: "Overall Dimensions", value: "~176 (H) × ~112 (L) × ~95 (W) cm" },
          { label: "Footprint", value: "1 m²" },
          { label: "Standard (Medium) Cabin", value: "External 174 H × 100 L × 85 W cm; internal height 160 cm" },
          { label: "Small (S) Cabin", value: "External 174 H × 90 L × 75 W cm; internal height 160 cm" },
          { label: "Large (L) Cabin", value: "External 184 H × 100 L × 85 W cm; internal height 170 cm" },
        ],
      },
      {
        category: "Liquid Nitrogen",
        items: [
          { label: "Pre-Cooling to −100 °C", value: "3.25 litres" },
          { label: "Per 3-Minute Session", value: "2.48 litres" },
          { label: "Supply Options", value: "Pressurised tank (e.g. CrioLab4, HVM 200 L) or non-pressurised Dewar" },
        ],
      },
      {
        category: "Safety Features",
        items: [
          { label: "Sensors", value: "Nitrogen overflow sensor, nitrogen level sensor, open-door sensor" },
          { label: "Protection", value: "Nitrogen pressure release valve, emergency stop" },
        ],
      },
    ],
    whatsIncluded: [
      "Arctic Zero cryosauna (standard Medium cabin; Small and Large sizes available)",
      "Protective cover and collar for shoulders and upper torso",
      "Gloves for arm protection",
      "Footwear",
      "Elevator pads for customer position adjustment",
      "Optional: Bluetooth audio system and controllable LED mood lighting under the cabin",
      "Standard and custom colour options for the outer shell and interior upholstery",
    ],
    protocol: {
      recommendedDuration: "Sessions of around 3 minutes (as configured by the operator)",
      frequency: "Per your operator's programme",
      preparation: [
        "Operate the unit only with a trained operator, and follow the supplied training and safety procedures.",
        "Pre-cool the cabin (up to 5 minutes) before the first session.",
      ],
      protocolSteps: [
        { step: "Prepare", instruction: "Fit the protective cover and collar, gloves and footwear, and set the elevator to the guest's height." },
        { step: "Session", instruction: "Run the automated session from the touch screen for the programmed time." },
        { step: "Finish", instruction: "Leave the cabin carefully, and check nitrogen level and supply before the next guest." },
      ],
      contraindications: [
        "Cryotherapy is not suitable for everyone. Consult a medical professional before use, especially if you have a heart or circulation condition.",
      ],
    },
    suitableEnvironments: [
      { type: "Longevity & Wellness Centres", description: "A small-footprint cryo station for premium recovery menus." },
      { type: "Gyms & Sports Teams", description: "Quick sessions between training blocks." },
      { type: "Spas & Clinics", description: "An automated unit that fits a single treatment room." },
    ],
    faqs: [
      { question: "Does it need assembly?", answer: "No. The Arctic Zero does not require assembly." },
      { question: "What does it run on?", answer: "It needs a 1.5 kW power supply and liquid nitrogen, from a pressurised tank or a non-pressurised Dewar." },
      { question: "Is training provided?", answer: "Yes. Onsite operator training and a free online training course are available." },
    ],
    relatedProductIds: ["cold-plunge-tub-new-ice-bath", "arctic-ring-round-cold-plunge", "cold-plunge-foldable-aircore"],
  },
};

// Helper function to synthesize detailed data for any remaining products that use default architecture
export function getProductDetail(id: ProductId): ProductDetail {
  if (productDetails[id]) {
    return productDetails[id];
  }

  return synthesizeProductDetail(products.find((p) => p.id === id) || products[0]);
}

/** Generic detail content for a product without hand-written details. */
export function synthesizeProductDetail(baseProduct: Product, all: Product[] = products): ProductDetail {
  // Intelligent fallback synthesis based on category and specs
  const isInfrared = baseProduct.category === "Wellness & Recovery Technology" && (baseProduct.name.toLowerCase().includes("cabin") || baseProduct.name.toLowerCase().includes("sauna"));
  const isMassage = baseProduct.name.toLowerCase().includes("massage") || baseProduct.name.toLowerCase().includes("recliner");
  const isCompression = baseProduct.name.toLowerCase().includes("compression") || baseProduct.name.toLowerCase().includes("normatec") || baseProduct.name.toLowerCase().includes("calf");
  const isMobility = baseProduct.category === "Mobility & Assistive Technology";
  const isRehab = baseProduct.category === "Rehabilitation & Physical Therapy";

  return {
    id: baseProduct.id,
    subtitle: `${baseProduct.tiers.join(" & ")} Tier ${baseProduct.category}`,
    tagline: `Professional-grade ${baseProduct.name.toLowerCase()} engineered for modern longevity, recovery, and clinical wellness spaces.`,
    overview: [
      baseProduct.description,
      `Engineered to meet the stringent demands of high-throughput commercial wellness facilities and discerning private estates, the ${baseProduct.name} integrates clinical-grade reliability with contemporary minimalist ergonomics.`,
      `Every component is selected for longevity, acoustic tranquility, and seamless integration into turnkey recovery suites.`,
    ],
    mechanismOfAction: {
      heading: isInfrared ? "Targeted Thermal Photobiomodulation" : isMassage ? "AI-Guided Mechanical Acupressure" : isCompression ? "Pneumatic Gradient Hemodynamic Flush" : isMobility ? "Precision Electric Drive Mobility" : "Ergonomic Therapeutic Support",
      description: `The ${baseProduct.name} harnesses calibrated therapeutic kinetics to optimize physiological recovery, decrease metabolic fatigue, and restore physical ease.`,
      points: [
        "Stimulates peripheral blood flow and lymphatic microcirculation.",
        "Relieves muscular tension, joint stiffness, and postural fatigue.",
        "Built with wipe-clean components tested for 24/7 continuous duty cycles.",
        "Supports autonomic nervous system balance and physical relaxation.",
      ],
    },
    features: [
      {
        title: "Precision Engineering",
        description: `Crafted with heavy-duty structural components and calibrated therapeutic sensors for consistent results.`,
        iconName: "ShieldCheck",
      },
      {
        title: "Intuitive Digital Interface",
        description: `Simplified controls allowing effortless session setup, duration adjustment, and customized intensity levels.`,
        iconName: "Sliders",
      },
      {
        title: "Commercial-Grade Durability",
        description: `Built for continuous duty cycles in high-volume spas, athletic clubs, and clinical suites.`,
        iconName: "Award",
      },
      {
        title: "Rapid Hygienic Sanitation",
        description: `Non-porous, wipe-clean surfaces enable fast, non-abrasive turnaround between consecutive guests.`,
        iconName: "Sparkles",
      },
    ],
    benefits: [
      {
        title: "Accelerated Recovery Time",
        description: "Flushes accumulated lactic acid and metabolic by-products to restore physical readiness.",
        metric: "Fast Restoration",
      },
      {
        title: "Deep Physical Ease",
        description: "Dissolves systemic muscle tightness and relieves spinal compressive strain.",
        metric: "Immediate Relief",
      },
      {
        title: "Enhanced Microcirculation",
        description: "Promotes localized vascular dilation and tissue oxygen delivery.",
        metric: "Active Circulation",
      },
      {
        title: "Commercial Reliability",
        description: "Zero maintenance downtime with modular parts and local technical support backing.",
        metric: "Turnkey Ready",
      },
    ],
    specGroups: [
      {
        category: "Primary Specifications",
        items: [
          { label: "Product Classification", value: baseProduct.category },
          { label: "Available Tiers", value: baseProduct.tiers.join(", ") },
          { label: "Key Features", value: baseProduct.specs.join(" • ") },
          { label: "Power Requirements", value: "220–240 V AC, 50/60 Hz Standard Grounded" },
        ],
      },
      {
        category: "Build & Materials",
        items: [
          { label: "Chassis / Enclosure", value: "Commercial-grade alloy / timber / durable polymer" },
          { label: "Surface Finish", value: "Antimicrobial, wipe-clean resilient formulation" },
          { label: "Operating Ambient Temp", value: "10°C to 40°C indoor climate-controlled room" },
        ],
      },
      {
        category: "Delivery & Setup",
        items: [
          { label: "Delivery & Setup", value: "Turnkey delivery, unpacking, and installation assistance" },
        ],
      },
    ],
    whatsIncluded: [
      `Primary ${baseProduct.name} unit with factory-tested core modules`,
      "Universal power supply cable and surge-protected electrical harness",
      "Digital operator console or wireless handheld controller",
      "Surface care microfiber kit and botanical sanitizing guidelines",
      "Full user guide and registration documents",
    ],
    protocol: {
      recommendedDuration: "15 to 45 minutes",
      frequency: "3 to 5 times weekly or per clinical program",
      preparation: [
        "Review user guide and verify correct room electrical supply.",
        "Ensure user is comfortably positioned and appropriate settings are dialed in.",
      ],
      protocolSteps: [
        { step: "Initiation", instruction: "Select desired intensity or auto program on the digital console." },
        { step: "Active Phase", instruction: "Remain relaxed and breathe deeply as the therapy sequence executes." },
        { step: "Conclusion", instruction: "Allow system to power down gracefully; wipe clean before subsequent session." },
      ],
      contraindications: [
        "Consult medical practitioner if carrying cardiac electronic implants or severe acute conditions.",
      ],
    },
    suitableEnvironments: [
      { type: "Wellness & Longevity Centres", description: "Acts as a core recovery modality for client health optimization." },
      { type: "Hotel Spas & Luxury Resorts", description: "Enhances private guest suite amenities with turnkey wellness technology." },
      { type: "Clinics & Physical Therapy", description: "Reliable equipment for assisted patient rehabilitation and musculoskeletal care." },
      { type: "Private Residences", description: "Bespoke home installation for private health and daily recovery routines." },
    ],
    faqs: [
      {
        question: `How quickly can the ${baseProduct.name} be installed and commissioned?`,
        answer: "GreenPulse Wellness provides delivery and assembly. Typical commissioning takes 1 to 3 hours depending on site logistics.",
      },
      {
        question: "What electrical requirements are needed?",
        answer: "The unit operates on standard 220–240V AC power. A dedicated 16A grounded circuit is recommended for continuous commercial usage.",
      },
    ],
    relatedProductIds: all
      .filter((p) => p.id !== baseProduct.id && (p.category === baseProduct.category || p.tiers.some((t) => baseProduct.tiers.includes(t))))
      .slice(0, 4)
      .map((p) => p.id),
  };
}
