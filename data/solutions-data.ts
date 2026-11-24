import { products, type Product, type ProductId } from "./home";

export type SpaceRequirement = {
  label: string;
  value: string;
  detail: string;
};

export type SolutionTurnkeyBundle = {
  id: string;
  name: string;
  tagline: string;
  recommendedFootprint: string;
  leadTime: string;
  idealFor: string;
  productIds: ProductId[];
  includedHighlights: string[];
};

export type SolutionOperatorMetric = {
  value: string;
  label: string;
  subtext: string;
};

export type SpaceBlueprintZone = {
  zoneName: string;
  squareFootage: string;
  modality: string;
  description: string;
  hardwareIds: ProductId[];
};

export type SolutionDetail = {
  id: string;
  slug: string;
  aliases: string[];
  title: string;
  eyebrow: string;
  headline: string;
  tagline: string;
  audience: string;
  overview: string[];
  heroImage: string;
  heroAspect: string;
  badge: string;
  accentColor: string;
  
  metrics: SolutionOperatorMetric[];
  
  spacePlanning: {
    minimumArea: string;
    optimalArea: string;
    ceilingHeight: string;
    electrical: string;
    hvacVentilation: string;
    acoustics: string;
    plumbingDrainage: string;
    layoutDescription: string;
    zones: SpaceBlueprintZone[];
  };

  operatorBenefits: {
    title: string;
    description: string;
    icon: string;
  }[];

  curatedProductIds: ProductId[];
  turnkeyBundles: SolutionTurnkeyBundle[];
  
  workflowProtocols: {
    phase: string;
    duration: string;
    guideline: string;
  }[];

  targetVenues: {
    type: string;
    rationale: string;
  }[];

  faqs: {
    question: string;
    answer: string;
  }[];
};

export const solutionsData: Record<string, SolutionDetail> = {
  recover: {
    id: "recover",
    slug: "recover",
    aliases: ["recover-restore", "recoverandrestore", "wellness"],
    title: "Recover & Restore",
    eyebrow: "Four Ways We Equip a Space · Modality 01",
    headline: "Heat, Cold and Light, Planned as One Recovery Floor",
    tagline: "Infrared saunas, cold plunges, compression and massage chairs, laid out as one calm, well-designed recovery space.",
    audience: "Wellness & longevity centres, hotel spas, fitness clubs & private wellness residences",
    heroImage: "/recoverandrestore/recoverandrestoremain.webp",
    heroAspect: "4:3",
    badge: "Heat, Cold & Relax",
    accentColor: "neutral",
    
    metrics: [
      {
        value: "450–1,200 sq.ft",
        label: "Typical Footprint",
        subtext: "Configurable modular suite layouts",
      },
      {
        value: "3 Zones",
        label: "Heat · Cold · Relax",
        subtext: "A planned flow from one station to the next",
      },
      {
        value: "Spec Sheet",
        label: "For Every Product",
        subtext: "Size, power and placement needs listed",
      },
      {
        value: "Self-Guided",
        label: "Session Flow",
        subtext: "Preset timers and simple controls",
      },
    ],

    overview: [
      "Members and guests expect a recovery space to feel as considered as the rest of your brand. The best floors are planned as a journey, with heat, cold and rest placed in a sensible order and a layout that is easy to run.",
      "GreenPulse designs, equips and launches recovery floors that combine infrared saunas, cold plunges, compression systems and massage chairs from one catalogue, so the look, the controls and the spec sheets all match.",
      "We plan the whole space: the layout, the power and ventilation, the installation, team training and your opening.",
    ],

    spacePlanning: {
      minimumArea: "450 sq.ft (Single Multi-Product Recovery Room)",
      optimalArea: "850–1,400 sq.ft (3-Zone Heat, Cold & Relax Circuit)",
      ceilingHeight: "2.7m (8.8 ft) minimum clearance for saunas and cold-plunge areas",
      electrical: "Dedicated supply for saunas and cold plunges as listed on each spec sheet; dedicated 230V 16A circuits for compression stations and chairs",
      hvacVentilation: "12–15 air changes/hour (ACH) with dedicated ducted extract for thermal cabins and positive air flow circulation",
      acoustics: "Partition walls with good sound insulation for quiet rest zones; ambient sound masking",
      plumbingDrainage: "Floor drain in proximity to contrast units; chilled water connection if integrating hydro-plunge pods",
      layoutDescription: "Our space planning prioritizes an intuitive flow. Guests move from heat (infrared cabin) to a cold plunge, then settle into compression and massage chairs to rest.",
      zones: [
        {
          zoneName: "Thermal & Infrared Pavilion",
          squareFootage: "250 sq.ft",
          modality: "Full-Spectrum Infrared & Red Light",
          description: "Dual and group cabins in warm timber with infrared heating, planned for easy cleaning and comfortable seating.",
          hardwareIds: ["halo-2-infrared-sauna-2-person-full-spectrum", "halo-3-infrared-sauna-3-person-full-spectrum", "halo-hybrid-2-infrared-sauna-2-person"],
        },
        {
          zoneName: "Cold Plunge & Cryo Zone",
          squareFootage: "350 sq.ft",
          modality: "Cold Immersion & Cryo",
          description: "A cold plunge or cryo system placed beside the heat zone, with drainage and a clear exit path.",
          hardwareIds: ["arctic-cube-cryotherapy-chamber", "arctic-steel-stainless-steel-cold-plunge-tub", "cold-plunge-tub-new-ice-bath"],
        },
        {
          zoneName: "Dynamic Recovery & Zero-G Lounge",
          squareFootage: "250 sq.ft",
          modality: "Compression & Massage",
          description: "Multi-station rest bays with wireless compression systems and massage chairs.",
          hardwareIds: ["pulsewave-max-8-chamber-air-compression-recovery-system", "serene-elite-massage-chair", "massage-chair-mid-range-lion"],
        },
      ],
    },

    operatorBenefits: [
      {
        title: "Autonomous Revenue Generation",
        description: "Preset timers and simple controls let guests run their own session with little staff time.",
        icon: "TrendingUp",
      },
      {
        title: "High-Yield Membership Add-Ons",
        description: "A recovery floor gives your gym or spa a clear premium offer to build memberships around.",
        icon: "ShieldCheck",
      },
      {
        title: "Commercial-Grade Duty Cycles",
        description: "Durable electronics and finishes chosen for steady daily use.",
        icon: "Cpu",
      },
      {
        title: "Complete Layout & Fitout Plan",
        description: "A full layout with power, drainage and ventilation notes (MEP) provided before installation.",
        icon: "Layers",
      },
    ],

    curatedProductIds: [
      "halo-2-infrared-sauna-2-person-full-spectrum",
      "halo-3-infrared-sauna-3-person-full-spectrum",
      "halo-hybrid-2-infrared-sauna-2-person",
      "arctic-cube-cryotherapy-chamber",
      "arctic-steel-stainless-steel-cold-plunge-tub",
      "pulsewave-max-8-chamber-air-compression-recovery-system",
      "serene-elite-massage-chair",
      "massage-chair-mid-range-lion",
    ],

    turnkeyBundles: [
      {
        id: "recover-starter",
        name: "Express Recovery Lounge",
        tagline: "A compact 2-product recovery bay for hotels and boutique training studios.",
        recommendedFootprint: "350–500 sq.ft",
        leadTime: "Confirmed in your quote pack",
        idealFor: "Boutique Fitness Studios, Hotel Spas, Executive Clubs",
        productIds: ["halo-2-infrared-sauna-2-person-full-spectrum", "pulsewave-max-8-chamber-air-compression-recovery-system", "massage-chair-mid-range-lion"],
        includedHighlights: [
          "1x Halo 2 Infrared Sauna (2 Person, Full Spectrum)",
          "2x PulseWave Max Compression Systems (8-Chamber)",
          "1x Serene Mid Full Body Massage Chair",
          "Complete electrical requirements documentation",
          "Staff training & cleaning guide",
        ],
      },
      {
        id: "recover-studio",
        name: "Comprehensive Recovery Suite",
        tagline: "Our multi-product contrast suite for dedicated recovery centres.",
        recommendedFootprint: "700–1,000 sq.ft",
        leadTime: "Confirmed in your quote pack",
        idealFor: "Dedicated Wellness Centres, Sports Training Facilities, Resorts",
        productIds: [
          "halo-3-infrared-sauna-3-person-full-spectrum",
          "arctic-cube-cryotherapy-chamber",
          "serene-elite-massage-chair",
          "pulsewave-max-8-chamber-air-compression-recovery-system",
        ],
        includedHighlights: [
          "1x Halo 3 Infrared Sauna (3 Person, Full Spectrum)",
          "1x Arctic Cube Cryotherapy Chamber",
          "2x Serene Elite Premium Full Body Massage Chairs",
          "3x PulseWave Max Compression Systems (8-Chamber)",
          "Custom space floorplan & sound-insulation notes",
        ],
      },
      {
        id: "recover-flagship",
        name: "Flagship Recovery Pavilion",
        tagline: "A multi-zone installation for high-volume wellness centres and athletic facilities.",
        recommendedFootprint: "1,200–2,500 sq.ft",
        leadTime: "Confirmed in your quote pack",
        idealFor: "Wellness Resorts, Athletic Franchises, Premium Sanctuaries",
        productIds: [
          "halo-3-infrared-sauna-3-person-full-spectrum",
          "halo-hybrid-2-infrared-sauna-2-person",
          "arctic-cube-cryotherapy-chamber",
          "arctic-steel-stainless-steel-cold-plunge-tub",
          "serene-elite-massage-chair",
          "massage-chair-mid-range-lion",
          "pulsewave-max-8-chamber-air-compression-recovery-system",
        ],
        includedHighlights: [
          "Dual thermal cabins (Halo 3 + Halo Hybrid 2)",
          "Dedicated cold and cryo zone",
          "4-bay pneumatic compression and lymphatic drainage station",
          "Team onboarding & training",
          "Spare parts kit as agreed in your quote pack",
        ],
      },
    ],

    workflowProtocols: [
      {
        phase: "Phase 1: Warm Up",
        duration: "25–35 mins",
        guideline: "A session in the infrared cabin, following the product guidance and your own screening rules.",
      },
      {
        phase: "Phase 2: Cool Down",
        duration: "2–3 mins",
        guideline: "A short cold plunge or cryo session, with a trained person nearby.",
      },
      {
        phase: "Phase 3: Rest",
        duration: "20–30 mins",
        guideline: "Time in a massage chair or compression station to rest and unwind.",
      },
      {
        phase: "Phase 4: Reset",
        duration: "5–10 mins",
        guideline: "Water, a shower and a short rest before leaving.",
      },
    ],

    targetVenues: [
      {
        type: "Wellness & Longevity Centres",
        rationale: "The core products for a membership-based recovery space, planned as one floor.",
      },
      {
        type: "Luxury Resort & Destination Spas",
        rationale: "Self-guided recovery services that add guest spend without extra therapist time.",
      },
      {
        type: "Athletic Performance Clubs",
        rationale: "A recovery zone beside the training floor, built for daily use.",
      },
      {
        type: "Private Residential Sanctuaries",
        rationale: "Private wellness rooms designed around your home.",
      },
    ],

    faqs: [
      {
        question: "How much power and HVAC does a Recover & Restore suite require?",
        answer: "A complete suite typically needs a dedicated higher-capacity supply for saunas and cold plunges, plus 16A single-phase sockets for chairs and compression systems. Each spec sheet lists the exact requirement, and we confirm it during the site visit.",
      },
      {
        question: "Can guests operate these machines independently?",
        answer: "Yes. Products have simple touch controls and automated cycle timers, so operators can run self-guided circuits with minimal front-desk oversight, following the safety guidance supplied.",
      },
      {
        question: "What service and warranty terms apply?",
        answer: "Warranty and service terms are set out in your quote pack for each product. Ask our team and we will share them.",
      },
    ],
  },

  agewell: {
    id: "agewell",
    slug: "agewell",
    aliases: ["senior-living", "mobility", "mobility-assist"],
    title: "AgeWell",
    eyebrow: "Four Ways We Equip a Space · Modality 02",
    headline: "Comfort & Gentle Wellness for Senior Living",
    tagline: "Easy-to-use massage chairs, warming wraps and leg compression for assisted living, residential care and homes.",
    audience: "Senior living communities, retirement residences, memory care, assisted living & home care",
    heroImage: "/recoverandrestore/agewell.webp",
    heroAspect: "16:10",
    badge: "Senior Comfort & Wellness",
    accentColor: "amber",

    metrics: [
      {
        value: "Easy",
        label: "Seating",
        subtext: "Lounge-style massage chairs",
      },
      {
        value: "Gentle",
        label: "Warmth",
        subtext: "Warming wraps and pads",
      },
      {
        value: "Leg",
        label: "Comfort",
        subtext: "Air compression for tired legs",
      },
      {
        value: "Simple",
        label: "Controls",
        subtext: "Easy single-touch operation",
      },
    ],

    overview: [
      "Comfortable, easy-to-use products make shared spaces more welcoming. The AgeWell line equips senior living communities and homes with relaxing seating and gentle comfort products, laid out for easy movement.",
      "Lounge-style massage chairs look like everyday furniture and run with a single touch, so residents can use them with little help.",
      "Alongside the chairs, AgeWell includes gentle comfort products: leg compression boots, warming wraps and a cold-and-heat pad for everyday aches.",
    ],

    spacePlanning: {
      minimumArea: "250 sq.ft (Comfort Corner)",
      optimalArea: "500–800 sq.ft (Senior Wellness & Relaxation Lounge)",
      ceilingHeight: "2.4m (7.8 ft) standard residential / facility height",
      electrical: "Standard 230V 10A/16A grounded sockets near each chair; a charging shelf for portable devices",
      hvacVentilation: "Comfort climate control maintained at 22–24°C with gentle, draft-free air flow",
      acoustics: "Low ambient noise (below 42 dBA); quiet chair motors and compression pumps",
      plumbingDrainage: "No special drainage needed; step-free, wide entryways (minimum 950mm clear width)",
      layoutDescription: "AgeWell floor plans keep routes step-free, leave wide turning space (minimum 1,500mm circle) for walkers and wheelchairs, use non-slip flooring and place chairs where residents can sit down and stand up easily.",
      zones: [
        {
          zoneName: "Relaxation Lounge",
          squareFootage: "250 sq.ft",
          modality: "Massage & Comfort Seating",
          description: "Lounge-style and full-body massage chairs with simple controls, spaced for easy access.",
          hardwareIds: ["serene-lounge-lite-massage-chair", "serene-360-swivel-massage-chair", "massage-chair-mid-range-lion"],
        },
        {
          zoneName: "Leg Comfort Bay",
          squareFootage: "150 sq.ft",
          modality: "Air Compression",
          description: "Recliner seating with air compression boots for tired legs after a day on the move.",
          hardwareIds: ["pulsewave-go-wireless-air-compression-boots", "pulsewave-recover-air-compression-recovery-system"],
        },
        {
          zoneName: "Gentle Warmth Corner",
          squareFootage: "150 sq.ft",
          modality: "Warmth & Contrast Comfort",
          description: "Warming wraps and a cold-and-heat pad in a quiet seating area.",
          hardwareIds: ["aurora-wrap-red-light-therapy-blanket", "frostfire-pad-cold-heat-therapy-pad"],
        },
      ],
    },

    operatorBenefits: [
      {
        title: "Easy for Residents to Use",
        description: "Single-touch programmes and furniture-style chairs let residents relax with little help from staff.",
        icon: "UserCheck",
      },
      {
        title: "A Welcoming Common Room",
        description: "Lounge-style chairs and warm, quiet corners make shared spaces more inviting.",
        icon: "HeartHandshake",
      },
      {
        title: "Low Staff Time",
        description: "Preset timers and automatic shut-off keep sessions simple to supervise.",
        icon: "ShieldAlert",
      },
      {
        title: "Durable, Wipe-Clean Finishes",
        description: "Upholstery and surfaces suited to daily cleaning routines.",
        icon: "Sparkles",
      },
    ],

    curatedProductIds: [
      "serene-lounge-lite-massage-chair",
      "serene-360-swivel-massage-chair",
      "massage-chair-mid-range-lion",
      "pulsewave-go-wireless-air-compression-boots",
      "pulsewave-recover-air-compression-recovery-system",
      "aurora-wrap-red-light-therapy-blanket",
      "frostfire-pad-cold-heat-therapy-pad",
    ],

    turnkeyBundles: [
      {
        id: "agewell-starter",
        name: "Residential Comfort Suite",
        tagline: "A relaxing comfort setup for private senior apartments or homecare rooms.",
        recommendedFootprint: "150–250 sq.ft",
        leadTime: "Confirmed in your quote pack",
        idealFor: "Private Residences, Independent Living Suites, Executive Assisted Living",
        productIds: ["serene-360-swivel-massage-chair", "pulsewave-go-wireless-air-compression-boots", "frostfire-pad-cold-heat-therapy-pad"],
        includedHighlights: [
          "1x Serene 360 Swivel Lounge Massage Chair",
          "1x PulseWave Go Wireless Air Compression Boots",
          "1x Frostfire Pad Cold, Heat & Red Light Therapy Pad",
          "In-home delivery, setup and family orientation",
        ],
      },
      {
        id: "agewell-community",
        name: "Senior Living Community Wellness Lounge",
        tagline: "Turnkey common-room installation for retirement communities and assisted care homes.",
        recommendedFootprint: "500–800 sq.ft",
        leadTime: "Confirmed in your quote pack",
        idealFor: "Retirement Communities, Assisted Living Facilities, Care Residences",
        productIds: [
          "serene-lounge-lite-massage-chair",
          "serene-360-swivel-massage-chair",
          "pulsewave-go-wireless-air-compression-boots",
          "aurora-wrap-red-light-therapy-blanket",
          "frostfire-pad-cold-heat-therapy-pad",
        ],
        includedHighlights: [
          "2x Serene Lounge Lite Compact Massage Armchairs",
          "1x Serene 360 Swivel Lounge Massage Chair",
          "2x PulseWave Go Wireless Air Compression Boots",
          "1x Aurora Wrap Red Light Therapy Blanket",
          "1x Frostfire Pad Cold, Heat & Red Light Therapy Pad",
          "Staff orientation and cleaning guide",
        ],
      },
    ],

    workflowProtocols: [
      {
        phase: "Morning Warm-Up",
        duration: "15–20 mins",
        guideline: "Gentle warmth and leg compression as part of a morning routine.",
      },
      {
        phase: "Afternoon Rest",
        duration: "15–30 mins",
        guideline: "A relaxing programme in a lounge massage chair.",
      },
      {
        phase: "Evening Wind-Down",
        duration: "15 mins",
        guideline: "A warming wrap or leg compression session before bed.",
      },
    ],

    targetVenues: [
      {
        type: "Assisted Living & Retirement Villages",
        rationale: "Upgrades common lounges and resident suites with comfortable products that make shared spaces more welcoming and less demanding for care staff.",
      },
      {
        type: "Memory Care & Specialized Senior Units",
        rationale: "Calm spaces with gentle warmth and supportive seating.",
      },
      {
        type: "Private Home Senior Adaptations",
        rationale: "Helps seniors stay comfortable in familiar surroundings at home.",
      },
    ],

    faqs: [
      {
        question: "Are the massage chairs easy for seniors to use?",
        answer: "Yes. The Serene lounge chairs run automatic programmes from a simple controller and look like everyday armchairs. Please ask a doctor to confirm massage is suitable for each resident, especially with implants, injuries or spinal conditions.",
      },
      {
        question: "Can you plan the lounge around residents' walkers and wheelchairs?",
        answer: "Yes. We lay out the room with step-free routes and wide turning space, and place each chair so residents can sit down and stand up easily from their own mobility aids.",
      },
    ],
  },

  rehabilitate: {
    id: "rehabilitate",
    slug: "rehabilitate",
    aliases: ["physio", "chiro", "physical-therapy"],
    title: "Rehabilitate",
    eyebrow: "Four Ways We Equip a Space · Modality 03",
    headline: "Practical Equipment for Physio & Chiropractic Practices",
    tagline: "Compression systems, percussion tools, warming wraps and light devices for clinics. Your clinic decides how it uses them.",
    audience: "Physiotherapy clinics, chiropractic practices and sports studios",
    heroImage: "/recoverandrestore/rehabilatemain.webp",
    heroAspect: "4:3",
    badge: "Practice Equipment",
    accentColor: "sky",

    metrics: [
      {
        value: "Compact",
        label: "Practice Footprint",
        subtext: "Products sized for consulting bays",
      },
      {
        value: "Portable",
        label: "Hand-Held Tools",
        subtext: "Percussion guns and red-light stands",
      },
      {
        value: "Heavy-Duty",
        label: "Built for Daily Use",
        subtext: "Durable finishes for busy practices",
      },
      {
        value: "Post-Session",
        label: "Compression Station",
        subtext: "A rest bay with compression systems",
      },
    ],

    overview: [
      "Busy practices need equipment that is comfortable, durable and easy for staff to use. The Rehabilitate line brings together practical products for treatment rooms and recovery bays.",
      "Thrum percussion massage guns, Aurora red-light blankets and Luma red-light devices give practitioners flexible tools for warm-up and soft-tissue sessions, alongside PulseWave compression systems for post-session recovery.",
      "Portable Luma Go red-light stands and the Frostfire cold-and-heat pad round out the range for warm-up and cool-down.",
    ],

    spacePlanning: {
      minimumArea: "150 sq.ft (Per Treatment Cubicle)",
      optimalArea: "600–1,200 sq.ft (Multi-Practitioner Studio / Rehab Gym)",
      ceilingHeight: "2.4m (7.8 ft) standard clinic height",
      electrical: "Standard 230V 16A grounded outlets placed along baseboards or floor boxes beneath table footprints to avoid trip hazards",
      hvacVentilation: "Good general ventilation and easy-to-clean surfaces in treatment rooms",
      acoustics: "Acoustically isolated consultation and treatment suites; quiet motorized actuators (below 48 dB)",
      plumbingDrainage: "Wash basin and clinical sanitation sink in each primary treatment room",
      layoutDescription: "Rooms are laid out so staff can move easily around each station, with simple access to product carts and changing areas.",
      zones: [
        {
          zoneName: "Percussion & Soft-Tissue Bay",
          squareFootage: "180 sq.ft",
          modality: "Percussive Therapy & Thermal Support",
          description: "Equipped with Thrum percussion massage guns and Aurora red-light blankets for warm-up and soft-tissue work.",
          hardwareIds: ["thrum-pro-massage-gun", "aurora-wrap-red-light-therapy-blanket"],
        },
        {
          zoneName: "Light & Contrast Bay",
          squareFootage: "180 sq.ft",
          modality: "Red Light & Cold/Heat",
          description: "Portable Luma Go red-light stands and the Frostfire cold-and-heat pad for warm-up and cool-down.",
          hardwareIds: ["luma-go-1000-portable-red-light-stand", "luma-go-1500-portable-red-light-stand", "frostfire-pad-cold-heat-therapy-pad"],
        },
        {
          zoneName: "Active Flush & Post-Treatment Recovery Bay",
          squareFootage: "200 sq.ft",
          modality: "Percussive Therapy & Dynamic Compression",
          description: "A rest lounge for use after a session, with compression systems and warmth products.",
          hardwareIds: ["pulsewave-max-8-chamber-air-compression-recovery-system", "thrum-pro-massage-gun", "aurora-wrap-red-light-therapy-blanket"],
        },
      ],
    },

    operatorBenefits: [
      {
        title: "Easier on Staff",
        description: "Adjustable height and easy controls help staff set up each station comfortably.",
        icon: "Shield",
      },
      {
        title: "Adjustable and Flexible",
        description: "Settings can be adjusted to suit different users.",
        icon: "Sliders",
      },
      {
        title: "Add-On Services",
        description: "Pairing your own sessions with a post-session compression bay gives clients a pleasant add-on.",
        icon: "PlusCircle",
      },
      {
        title: "Built to Last",
        description: "Tear-resistant, wipe-clean upholstery that stands up to regular disinfecting.",
        icon: "CheckCircle",
      },
    ],

    curatedProductIds: [
      "pulsewave-max-8-chamber-air-compression-recovery-system",
      "pulsewave-recover-air-compression-recovery-system",
      "thrum-pro-massage-gun",
      "thrum-deep-massage-gun",
      "aurora-wrap-red-light-therapy-blanket",
      "luma-go-1000-portable-red-light-stand",
      "frostfire-pad-cold-heat-therapy-pad",
    ],

    turnkeyBundles: [
      {
        id: "rehab-clinic-starter",
        name: "Private Practitioner Treatment Suite",
        tagline: "An essential setup for solo practitioners and sports massage specialists.",
        recommendedFootprint: "180–250 sq.ft",
        leadTime: "Confirmed in your quote pack",
        idealFor: "Solo Practice Clinics, Sports Physio Rooms, Private Consulting Suites",
        productIds: ["luma-go-1000-portable-red-light-stand", "thrum-pro-massage-gun", "aurora-wrap-red-light-therapy-blanket"],
        includedHighlights: [
          "1x Luma Go 1000 Portable Red Light Therapy Stand",
          "1x Thrum Pro Professional Massage Gun (30 Speed)",
          "1x Aurora Wrap Red Light Therapy Blanket",
          "Complete room setup, levelling and electrical safety check",
        ],
      },
      {
        id: "rehab-sports-centre",
        name: "Comprehensive Practice & Sports Suite",
        tagline: "A multi-station layout for athletic training centres and multi-practitioner clinics.",
        recommendedFootprint: "600–1,000 sq.ft",
        leadTime: "Confirmed in your quote pack",
        idealFor: "Sports Centres, Multi-Bed Physio Practices, Team Facilities",
        productIds: [
          "pulsewave-max-8-chamber-air-compression-recovery-system",
          "luma-go-1500-portable-red-light-stand",
          "frostfire-pad-cold-heat-therapy-pad",
          "thrum-pro-massage-gun",
        ],
        includedHighlights: [
          "4x PulseWave Max Compression Systems (8-Chamber)",
          "1x Luma Go 1500 Portable Red Light Therapy Stand",
          "1x Frostfire Pad Cold, Heat & Red Light Therapy Pad",
          "2x Professional Percussion Massage Units",
          "Room layout and certified technician installation",
        ],
      },
    ],

    workflowProtocols: [
      {
        phase: "Warm-Up",
        duration: "10 mins",
        guideline: "Localised warmth and percussion tools as part of the practitioner's own routine.",
      },
      {
        phase: "Session",
        duration: "20–30 mins",
        guideline: "Your clinic's own session, run according to your own professional protocols.",
      },
      {
        phase: "Post-Session Rest",
        duration: "15–20 mins",
        guideline: "Sequential air compression and rest as a pleasant way to finish a visit.",
      },
    ],

    targetVenues: [
      {
        type: "Physical Therapy & Chiropractic Clinics",
        rationale: "Practical equipment for treatment rooms and recovery bays. Clinics are responsible for how they use it.",
      },
      {
        type: "Chiropractic Practices",
        rationale: "Comfortable, durable products for consulting and recovery bays.",
      },
      {
        type: "Sports Team Training Rooms",
        rationale: "Quick-turnaround recovery stations for athletes.",
      },
    ],

    faqs: [
    ],
  },

  "live-well": {
    id: "live-well",
    slug: "live-well",
    aliases: ["livewell", "homecare", "clinical-homecare"],
    title: "Live Well",
    eyebrow: "Four Ways We Equip a Space · Modality 04",
    headline: "Comfort and Recovery Products for Care Settings & Homes",
    tagline: "Comfortable loungers, leg compression and gentle warmth for clinics, care settings and home recovery rooms.",
    audience: "Clinics, care settings, private suites and homes",
    heroImage: "/recoverandrestore/livewell.webp",
    heroAspect: "1:1",
    badge: "Comfort & Home Recovery",
    accentColor: "neutral",

    metrics: [
      {
        value: "Compact",
        label: "Home-Friendly",
        subtext: "Sized for domestic rooms and doorways",
      },
      {
        value: "Zero-G",
        label: "Comfort Seating",
        subtext: "Reclining, supportive seating",
      },
      {
        value: "Planned",
        label: "Delivery & Setup",
        subtext: "Delivered, assembled and tested on site",
      },
      {
        value: "Wipe-Clean",
        label: "Easy Cleaning",
        subtext: "Contact surfaces made for regular cleaning",
      },
    ],

    overview: [
      "Comfort matters most when someone is resting. The Live Well line brings together supportive seating, gentle warmth and leg compression for clinics, care settings and home rooms.",
      "We equip private suites, waiting lounges and home recovery rooms with comfortable loungers, compact infrared cabins and easy-to-use compression boots.",
      "Every room is different, so we plan the layout, delivery and installation with you. Ask our team about the options available for your setting.",
    ],

    spacePlanning: {
      minimumArea: "200 sq.ft (Home Convalescence Room / Patient Bay)",
      optimalArea: "450–800 sq.ft (Hospital Executive Wellness Suite / Clinic Recovery Wing)",
      ceilingHeight: "2.4m (7.8 ft) standard room height",
      electrical: "Standard residential 230V 10A/16A outlets with circuit surge suppression; low-EMF electrical components for sensitive patients",
      hvacVentilation: "Gentle HEPA-filtered clean air flow; humidity maintained at 45–55% for optimal respiratory and skin comfort",
      acoustics: "Ultra-quiet operation (under 38 dBA) ensures patients can rest, sleep, or meditate while receiving therapy",
      plumbingDrainage: "No specialized plumbing required",
      layoutDescription: "Live Well environments are organized around rest, low sensory stress, and ease of patient access. Equipment is positioned to facilitate effortless caregiver transfers while maintaining a warm, calming aesthetic rather than a sterile clinical atmosphere.",
      zones: [
        {
          zoneName: "Clinical Zero-Gravity Rest Station",
          squareFootage: "140 sq.ft",
          modality: "Zero-Gravity Comfort Seating",
          description: "A supportive lounger with leg elevation, designed for comfortable rest.",
          hardwareIds: ["massage-chair-mid-range-lion", "serene-360-swivel-massage-chair", "serene-lounge-lite-massage-chair"],
        },
        {
          zoneName: "Gentle Home Thermal & Circulatory Bay",
          squareFootage: "160 sq.ft",
          modality: "Compression & Gentle Warmth",
          description: "A compact infrared cabin or warming pads, for a comfortable end to the day.",
          hardwareIds: ["halo-2-infrared-sauna-2-person-full-spectrum", "pulsewave-go-wireless-air-compression-boots", "frostfire-pad-cold-heat-therapy-pad"],
        },
        {
          zoneName: "Warming Wrap Corner",
          squareFootage: "120 sq.ft",
          modality: "Gentle Warmth & Light",
          description: "Warming and red-light wraps beside a comfortable chair, for a quiet end to the day.",
          hardwareIds: ["aurora-wrap-red-light-therapy-blanket", "serene-lounge-lite-massage-chair"],
        },
      ],
    },

    operatorBenefits: [
      {
        title: "Clinic and Home Comfort",
        description: "Lets clinics and care settings offer a comfortable, well-designed recovery corner.",
        icon: "Home",
      },
      {
        title: "Planned Around Your Room",
        description: "Layouts and product choices fitted to the room, power and doorway sizes you have.",
        icon: "Repeat",
      },
      {
        title: "No Renovation Needed",
        description: "Compact dimensions, standard domestic electrical requirements and doorway-friendly assembly.",
        icon: "Wrench",
      },
      {
        title: "Comfortable by Design",
        description: "Comfortable products with a furniture-style finish that suits homes and private suites.",
        icon: "Award",
      },
    ],

    curatedProductIds: [
      "massage-chair-mid-range-lion",
      "serene-360-swivel-massage-chair",
      "serene-lounge-lite-massage-chair",
      "halo-2-infrared-sauna-2-person-full-spectrum",
      "halo-1a-infrared-sauna-single-full-spectrum",
      "pulsewave-go-wireless-air-compression-boots",
      "frostfire-pad-cold-heat-therapy-pad",
      "aurora-wrap-red-light-therapy-blanket",
    ],

    turnkeyBundles: [
      {
        id: "livewell-home-convalescence",
        name: "Home Recovery Suite",
        tagline: "A comfortable in-home recovery setup for rest at home.",
        recommendedFootprint: "150–250 sq.ft",
        leadTime: "Confirmed in your quote pack",
        idealFor: "Private Homes, Home Care, Executive Suites",
        productIds: ["serene-360-swivel-massage-chair", "pulsewave-go-wireless-air-compression-boots", "frostfire-pad-cold-heat-therapy-pad"],
        includedHighlights: [
          "1x Serene 360 Swivel Lounge Massage Chair",
          "1x PulseWave Go Wireless Air Compression Boots",
          "1x Frostfire Pad Cold, Heat & Red Light Therapy Pad",
          "Home delivery, assembly and a walkthrough",
        ],
      },
      {
        id: "livewell-hospital-vip",
        name: "Private Suite Recovery Lounge",
        tagline: "A high-comfort lounge for private rooms and executive outpatient centres.",
        recommendedFootprint: "350–600 sq.ft",
        leadTime: "Confirmed in your quote pack",
        idealFor: "Private Suites, Outpatient Centres, Wellness Resorts",
        productIds: [
          "serene-lounge-lite-massage-chair",
          "serene-360-swivel-massage-chair",
          "halo-1-infrared-sauna-single-full-spectrum",
          "pulsewave-go-wireless-air-compression-boots",
        ],
        includedHighlights: [
          "1x Serene Lounge Lite Compact Massage Armchair",
          "1x Serene 360 Swivel Lounge Massage Chair",
          "1x Halo 1 Infrared Sauna (Single Person, Full Spectrum)",
          "1x PulseWave Go Wireless Air Compression Boots",
          "Cleaning guidance and facility staff training",
        ],
      },
    ],

    workflowProtocols: [
      {
        phase: "Morning Warmth",
        duration: "20 mins",
        guideline: "Gentle calf and foot compression as part of a morning routine.",
      },
      {
        phase: "Midday Rest",
        duration: "45 mins",
        guideline: "Time in a zero-gravity recliner to rest.",
      },
      {
        phase: "Evening Warmth",
        duration: "20 mins",
        guideline: "Low-temperature infrared warmth to wind down in the evening.",
      },
    ],

    targetVenues: [
      {
        type: "Private Clinics & Care Suites",
        rationale: "Adds comfortable, well-designed amenities to private rooms.",
      },
      {
        type: "Homecare & Convalescent Residences",
        rationale: "Brings comfortable recovery products into home rooms without renovation.",
      },
      {
        type: "Executive Health Centres",
        rationale: "Calm, comfortable seating for waiting and rest areas.",
      },
    ],

    faqs: [
      {
        question: "How are home setups arranged?",
        answer: "We plan delivery, installation and a walkthrough around your home and timeline. Ask our team about the options available in your area.",
      },
      {
        question: "Does the equipment fit through standard home doorways?",
        answer: "Products are chosen with doorway and elevator sizes in mind. Each spec sheet lists the dimensions, and we check access during the site visit.",
      },
      {
        question: "Is zero-gravity seating suitable for everyone?",
        answer: "Not for everyone. Please consult a doctor before use, especially if you have a heart condition, are pregnant or have any health concern. We cannot advise on medical conditions.",
      },
    ],
  },
};

export function getSolutionBySlug(slug: string): SolutionDetail | undefined {
  const normalized = slug.toLowerCase().trim();
  
  // Direct match
  if (solutionsData[normalized]) {
    return solutionsData[normalized];
  }

  // Alias match
  return Object.values(solutionsData).find(
    (s) => s.slug === normalized || s.aliases.includes(normalized),
  );
}

export function getAllSolutions(): SolutionDetail[] {
  return Object.values(solutionsData);
}

export function getCuratedProductsForSolution(solution: SolutionDetail, all: Product[] = products): Product[] {
  return solution.curatedProductIds
    .map((id) => all.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}
