import type { ProductDetail, ProductProtocol } from "./products-data";

/**
 * Detail pages for the smaller recovery devices: Thrum massage guns, Ember / Aurora blankets, Frostfire pad and joint wrap.
 * Product detail data.
 * Wellness wording only: no treatment claims, no pricing.
 */

const SAFETY =
  "Not suitable for everyone. Consult a medical professional before use, especially if you are pregnant, have a medical implant, an injury, or reduced skin sensation, and follow the supplied instructions.";

const protocol = (recommendedDuration: string, steps: ProductProtocol["protocolSteps"], prep: string[]): ProductProtocol => ({
  recommendedDuration,
  frequency: "Per your wellness professional's programme",
  preparation: prep,
  protocolSteps: steps,
  contraindications: [SAFETY],
});

const gunProtocol = protocol(
  "As advised by your wellness professional",
  [
    { step: "Start low", instruction: "Begin on the lowest speed and choose a suitable head." },
    { step: "Glide", instruction: "Move slowly over the muscle belly without pressing hard." },
    { step: "Finish", instruction: "Switch off, clean the head and recharge." },
  ],
  ["Check the battery level and attach the chosen head firmly.", "Use over clothing or clean, dry skin."],
);

const SPACES = [
  { type: "Gyms & Sports Teams", description: "Quick warm-up and cool-down support for athletes." },
  { type: "Physio & Wellness Clinics", description: "A portable add-on for the treatment room." },
  { type: "Private Residences", description: "A personal recovery tool for home routines." },
];

export const deviceDetails: Record<string, ProductDetail> = {
  /* ---------------- Thrum massage guns ---------------- */

  "thrum-lite-massage-gun": {
    id: "thrum-lite-massage-gun",
    // Konbest catalogue 2026, p.29 (JM04Sa, "Mini"). The earlier hot & cold head text was not in the catalogue.
    subtitle: "Compact Mini Percussion Massage Gun",
    tagline: "A slim, brushless mini massage gun with 4 speeds, 4 heads and up to 8 hours per charge.",
    overview: [
      "The Thrum Lite is a slim, compact percussion massage gun built for gym bags, travel and desk-side use. A brushless motor drives the head with a 6 mm stroke across four speed levels.",
      "Two 2000 mAh batteries give up to 8 hours of working time, and it charges over USB Type-C. Four interchangeable heads are included, and it weighs 840 g.",
    ],
    mechanismOfAction: {
      heading: "Compact Brushless Percussion",
      description: "A brushless motor drives the head in rapid, short 6 mm strokes against the muscle, at one of four speeds.",
      points: ["Brushless motor.", "4 speed levels.", "6 mm amplitude.", "Up to 8 hours per charge."],
    },
    features: [
      { title: "Mini Size", description: "Slim and light for travel and desk-side use.", iconName: "Move" },
      { title: "Brushless Motor", description: "Smooth brushless drive at four speeds.", iconName: "Zap" },
      { title: "Long Battery Life", description: "Two 2000 mAh cells, up to 8 hours of use.", iconName: "BatteryCharging" },
      { title: "4 Heads", description: "Four interchangeable massage heads.", iconName: "Layers" },
    ],
    benefits: [
      { title: "All-Day Battery", description: "Up to 8 hours of working time.", metric: "8 Hours" },
      { title: "Take It Anywhere", description: "Compact body for the gym bag or carry-on.", metric: "Mini" },
    ],
    specGroups: [
      {
        category: "Specifications",
        items: [
          { label: "Motor", value: "Brushless" },
          { label: "Speed Levels", value: "4" },
          { label: "Amplitude", value: "6 mm" },
          { label: "Battery", value: "2000 mAh × 2" },
          { label: "Working Time", value: "Up to 8 hours" },
          { label: "Heads", value: "4" },
          { label: "Output", value: "7.4 V" },
          { label: "Charging", value: "USB Type-C" },
          { label: "Weight", value: "840 g" },
          { label: "Colour", value: "Black" },
        ],
      },
    ],
    whatsIncluded: ["Thrum Lite massage gun", "4 massage heads", "USB Type-C charging cable"],
    protocol: gunProtocol,
    suitableEnvironments: SPACES,
    faqs: [
      { question: "How does it charge?", answer: "Over USB Type-C." },
      { question: "How long does the battery last?", answer: "Up to 8 hours of working time from its two 2000 mAh batteries." },
      { question: "How many speeds and heads does it have?", answer: "4 speed levels and 4 interchangeable heads." },
    ],
    relatedProductIds: ["thrum-pro-massage-gun", "thrum-deep-massage-gun", "frostfire-pad-cold-heat-therapy-pad"],
  },

  "thrum-pro-massage-gun": {
    id: "thrum-pro-massage-gun",
    // Konbest catalogue 2026, p.29 (JM003). RPM, stall force and LCD display were not in the catalogue and were removed.
    subtitle: "Professional 30-Speed Percussion Massage Gun",
    tagline: "A full-size brushless massage gun with 30 speed levels, 6 or 8 heads and 3 to 4 hours per charge.",
    overview: [
      "The Thrum Pro is a full-size percussion massage gun for trainers, therapists and athletes. A brushless motor drives the head across 30 speed levels, so you can go from a gentle warm-up to firm work on larger muscles.",
      "It comes with 6 or 8 interchangeable heads, runs for 3 to 4 hours on its 2500 mAh, 24 V battery and recharges from the supplied DC charger (100–240 V). The body is ABS and PC in black, carbon fibre or grey, measures 258 × 265 × 65 mm and weighs 1.1 kg.",
    ],
    mechanismOfAction: {
      heading: "Percussion with 30 Speed Levels",
      description: "A brushless motor drives the head in rapid, short strokes against the muscle, at a speed chosen from 30 levels.",
      points: ["30 speed levels.", "Brushless motor.", "6 or 8 interchangeable heads.", "3 to 4 hours per charge."],
    },
    features: [
      { title: "30 Speed Levels", description: "Fine control from gentle to firm.", iconName: "Sliders" },
      { title: "6 or 8 Heads", description: "Interchangeable heads for different muscle groups.", iconName: "Layers" },
      { title: "Brushless Motor", description: "Smooth brushless drive.", iconName: "Zap" },
      { title: "Three Finishes", description: "Black, carbon fibre or grey.", iconName: "Sparkles" },
    ],
    benefits: [
      { title: "Fine Control", description: "30 speeds for different muscle groups and users.", metric: "30 Speeds" },
      { title: "Session-Ready", description: "3 to 4 hours of use per charge.", metric: "3–4 Hours" },
    ],
    specGroups: [
      {
        category: "Specifications",
        items: [
          { label: "Motor", value: "Brushless" },
          { label: "Speed Levels", value: "30" },
          { label: "Heads", value: "6 or 8" },
          { label: "Battery", value: "2500 mAh, 24 V" },
          { label: "Working Time", value: "3–4 hours" },
          { label: "Charging", value: "DC charger, 100–240 V, 50/60 Hz input" },
          { label: "Material", value: "ABS + PC" },
          { label: "Colours", value: "Black, carbon fibre, grey" },
          { label: "Size / Weight", value: "258 × 265 × 65 mm / 1.1 kg" },
        ],
      },
    ],
    whatsIncluded: ["Thrum Pro massage gun", "6 or 8 interchangeable heads", "DC charger"],
    protocol: gunProtocol,
    suitableEnvironments: SPACES,
    faqs: [
      { question: "How many speeds does it have?", answer: "30 speed levels." },
      { question: "How many heads come with it?", answer: "6 or 8 interchangeable heads, depending on the set." },
      { question: "How long does the battery last?", answer: "3 to 4 hours from its 2500 mAh, 24 V battery." },
    ],
    relatedProductIds: ["thrum-deep-massage-gun", "thrum-lite-massage-gun", "frostfire-pad-cold-heat-therapy-pad"],
  },

  "thrum-deep-massage-gun": {
    id: "thrum-deep-massage-gun",
    // Konbest catalogue 2026, p.29 (JM019). The earlier "12 mm stroke" belongs to the BM05 on the same page.
    subtitle: "Massage Gun with Heated Head",
    tagline: "A brushless massage gun with a heated head, 3 speeds, 5 heads and up to 10 hours per charge.",
    overview: [
      "The Thrum Deep is a percussion massage gun with a heated head, so you can add gentle warmth to a massage on tight shoulders, back or legs. It has three functions (massage, beauty and heating) and three speed levels.",
      "A brushless motor drives five interchangeable heads. The 2400 mAh battery gives up to 10 hours of working time and charges over USB Type-C (5 V, 2 A). The body is ABS, PC and silicone in black and grey, measures 172 × 153 × 47 mm and weighs 700 g.",
    ],
    mechanismOfAction: {
      heading: "Percussion with Warmth",
      description: "A brushless motor drives the head in rapid, short strokes against the muscle, while the heated head adds gentle warmth.",
      points: ["Heated massage head.", "3 speed levels.", "5 interchangeable heads.", "Up to 10 hours per charge."],
    },
    features: [
      { title: "Heated Head", description: "Adds gentle warmth during the massage.", iconName: "Flame" },
      { title: "3 Functions", description: "Massage, beauty and heating modes.", iconName: "Sliders" },
      { title: "5 Heads", description: "Interchangeable heads for different areas.", iconName: "Layers" },
      { title: "Long Battery Life", description: "2400 mAh, up to 10 hours of use.", iconName: "BatteryCharging" },
    ],
    benefits: [
      { title: "Warm Massage", description: "Heat and percussion in one tool.", metric: "Heated" },
      { title: "All-Day Battery", description: "Up to 10 hours per charge.", metric: "10 Hours" },
    ],
    specGroups: [
      {
        category: "Specifications",
        items: [
          { label: "Motor", value: "Brushless" },
          { label: "Functions", value: "Massage, beauty, heating" },
          { label: "Speed Levels", value: "3" },
          { label: "Heads", value: "5" },
          { label: "Battery", value: "2400 mAh" },
          { label: "Working Time", value: "Up to 10 hours" },
          { label: "Charging", value: "USB Type-C, 5 V / 2 A input (7.4 V output)" },
          { label: "Material", value: "ABS + PC + silicone" },
          { label: "Size / Weight", value: "172 × 153 × 47 mm / 700 g" },
          { label: "Colour", value: "Black / grey" },
        ],
      },
    ],
    whatsIncluded: ["Thrum Deep massage gun", "5 massage heads", "USB Type-C charging cable"],
    protocol: gunProtocol,
    suitableEnvironments: SPACES,
    faqs: [
      { question: "Does the Thrum Deep have a heated head?", answer: "Yes. Its head can warm up during the massage, alongside the massage and beauty functions." },
      { question: "How many speeds and heads does it have?", answer: "3 speed levels and 5 interchangeable heads." },
      { question: "How long does the battery last?", answer: "Up to 10 hours from its 2400 mAh battery." },
    ],
    relatedProductIds: ["thrum-pro-massage-gun", "thrum-lite-massage-gun", "frostfire-pad-cold-heat-therapy-pad"],
  },

  /* ---------------- Ember / Aurora blankets ---------------- */

  "sauna-blanket-rl301": {
    id: "sauna-blanket-rl301",
    // Konbest catalogue 2026, p.34 (RL301 single-zone far-infrared sauna blanket). The earlier 5-in-1 dome
    // figures belonged to the RL303 therapy pod on p.35 and were removed.
    subtitle: "Single-Zone Far-Infrared Sauna Blanket",
    tagline: "A full-body, zip-up far-infrared sauna blanket: 25–80 °C, 5–60 minute timer, 600 W.",
    overview: [
      "The Ember Wrap is a full-body far-infrared sauna blanket. You lie inside and zip it closed, and low-EMF carbon-fibre heating wires warm the whole blanket as a single zone, from 25 °C up to 80 °C, for a deep, relaxing sweat at home or in a clinic.",
      "The timer runs from 5 to 60 minutes and the blanket draws 600 W. Inside, layers of fireproof cotton, an overheat protection layer and a temperature sensor layer sit between waterproof, corrosion-resistant PVC leather and a flame-resistant PU leather outer, with an explosion-proof socket for the controller.",
      "It is waterproof and easy to wipe clean, measures 180 × 180 cm when open, folds down for storage and weighs 8.5 kg.",
    ],
    mechanismOfAction: {
      heading: "Full-Body Far-Infrared Warmth",
      description: "Carbon-fibre heating wires inside the blanket give off far-infrared warmth that the body absorbs directly, creating a sweat at a comfortable temperature.",
      points: ["Single heating zone, 25–80 °C.", "Low-EMF carbon-fibre heating wire.", "5–60 minute timer.", "Overheat protection and temperature sensor."],
    },
    features: [
      { title: "Zip-Up Full Body", description: "Lie inside and zip it closed for full-body warmth.", iconName: "Layers" },
      { title: "Low-EMF Heating Wires", description: "Carbon-fibre far-infrared heating wire.", iconName: "Flame" },
      { title: "Safety Layers", description: "Overheat protection, temperature sensor, fireproof cotton and an explosion-proof socket.", iconName: "ShieldCheck" },
      { title: "Waterproof & Foldable", description: "Wipe-clean PU and PVC leather, folds for storage.", iconName: "Sparkles" },
    ],
    benefits: [
      { title: "Sauna at Home", description: "A full-body sweat without a sauna cabin.", metric: "25–80 °C" },
      { title: "Easy to Store", description: "Folds away after each session.", metric: "8.5 kg" },
    ],
    specGroups: [
      {
        category: "Specifications",
        items: [
          { label: "Type", value: "1-zone zip-up full-body sauna blanket" },
          { label: "Heating", value: "Far-infrared, low-EMF carbon-fibre heating wire" },
          { label: "Temperature Range", value: "25–80 °C" },
          { label: "Timer", value: "5–60 minutes" },
          { label: "Rated Power", value: "600 W" },
          { label: "Size", value: "180 × 180 cm" },
          { label: "Weight", value: "8.5 kg" },
          { label: "Materials", value: "Flame-resistant PU leather outer, waterproof anti-corrosion PVC leather, fireproof cotton" },
          { label: "Safety", value: "Overheat protection layer, temperature sensor, explosion-proof socket" },
        ],
      },
    ],
    whatsIncluded: ["Ember Wrap sauna blanket", "Controller", "Power cable"],
    protocol: protocol(
      "5 to 60 minutes (adjustable timer)",
      [
        { step: "Set", instruction: "Choose the temperature and the timer on the controller." },
        { step: "Session", instruction: "Lie inside, zip the blanket closed and stay hydrated while it runs." },
        { step: "Finish", instruction: "Switch off, let it cool, then wipe the inside clean." },
      ],
      ["Lay the blanket flat on a bed, mat or treatment couch.", "Start at a lower temperature and increase gradually."],
    ),
    suitableEnvironments: SPACES.slice(1).concat([{ type: "Spas & Wellness Centres", description: "A sauna-blanket station for recovery menus." }]),
    faqs: [
      { question: "How hot does the Ember Wrap get?", answer: "From 25 °C up to 80 °C, set on the controller." },
      { question: "What is the timer range?", answer: "5 to 60 minutes." },
      { question: "Does the Ember Wrap have red light?", answer: "No. It is a far-infrared heat blanket. For red and near-infrared light, see the Aurora Wrap." },
    ],
    relatedProductIds: ["aurora-wrap-red-light-therapy-blanket", "frostfire-pad-cold-heat-therapy-pad", "thrum-pro-massage-gun"],
  },

  "aurora-wrap-red-light-therapy-blanket": {
    id: "aurora-wrap-red-light-therapy-blanket",
    subtitle: "Full-Body Red & Near-Infrared Light Blanket",
    tagline: "A 180 × 180 cm flexible blanket with 2,240 LEDs at 660 nm + 850 nm, three light modes and five intensity levels.",
    overview: [
      "The Aurora Wrap is a full-body, wrap-around flexible light blanket delivering 660 nm red and 850 nm near-infrared light together. It opens to 180 × 180 cm for full-body coverage.",
      "Three light modes (constant wave, 10 Hz pulse and 40 Hz pulse) and five intensity levels are available, with a 10 to 60 minute timer. The flexible, foldable waterproof PU + TPU casing runs on a safe DC 24 V low-voltage supply.",
      "Light comes from 2,240 LED units (6,720 high-output chips, 660 nm : 850 nm in a 1 : 2 ratio) at 112–130 mW/cm² and 200 W rated power.",
    ],
    mechanismOfAction: {
      heading: "Wrap-Around Red & Near-Infrared LED Array",
      description: "A flexible LED blanket surrounds the body with two wavelengths, with constant or pulsed output set from the controller.",
      points: [
        "2,240 LEDs / 6,720 chips, 660 nm : 850 nm = 1 : 2.",
        "Optical power density 112–130 mW/cm².",
        "Constant wave, 10 Hz pulse and 40 Hz pulse modes.",
        "Five intensity levels and a 10–60 minute timer.",
      ],
    },
    features: [
      { title: "Full-Body Coverage", description: "180 × 180 cm flexible blanket.", iconName: "Maximize" },
      { title: "Dual Wavelength", description: "660 nm red + 850 nm near-infrared.", iconName: "Sun" },
      { title: "3 Modes, 5 Levels", description: "Constant, 10 Hz and 40 Hz pulse with five intensity levels.", iconName: "Sliders" },
      { title: "Low-Voltage Design", description: "DC 24 V supply in a waterproof PU + TPU casing.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "High LED Count", description: "2,240 LEDs across the blanket.", metric: "2,240 LEDs" },
      { title: "Packs Down Small", description: "Folds to 103 × 18 × 31.5 cm.", metric: "8.1 kg" },
    ],
    specGroups: [
      {
        category: "Light & Power",
        items: [
          { label: "Rated Power", value: "200 W" },
          { label: "Total LEDs", value: "2,240 units (6,720 high-output chips)" },
          { label: "Wavelength Ratio", value: "660 nm : 850 nm = 1 : 2" },
          { label: "Optical Power Density", value: "112–130 mW/cm²" },
          { label: "Light Modes", value: "Constant wave, 10 Hz pulse, 40 Hz pulse" },
          { label: "Intensity Levels", value: "5" },
          { label: "Timer", value: "10–60 minutes" },
          { label: "Supply", value: "DC 24 V" },
        ],
      },
      {
        category: "Dimensions",
        items: [
          { label: "Unfolded", value: "180 × 180 cm" },
          { label: "Folded / Packaging", value: "103 × 18 × 31.5 cm" },
          { label: "Gross Weight", value: "8.1 kg" },
          { label: "Casing", value: "Waterproof PU + TPU, flexible and foldable" },
        ],
      },
    ],
    whatsIncluded: ["Aurora Wrap light blanket", "Controller", "DC 24 V power adapter"],
    protocol: protocol(
      "10 to 60 minutes (adjustable timer)",
      [
        { step: "Set up", instruction: "Lay the blanket flat, then choose the mode, intensity and timer." },
        { step: "Session", instruction: "Lie on or under the blanket and relax for the set time." },
        { step: "Finish", instruction: "Switch off, fold the blanket and wipe the casing." },
      ],
      ["Clean, dry skin free of products.", "Follow the supplied safety and eye-protection instructions."],
    ),
    suitableEnvironments: [
      { type: "Wellness & Longevity Centres", description: "A full-body light station that packs away easily." },
      { type: "Spas & Clinics", description: "Compact storage for shared treatment rooms." },
      { type: "Private Residences", description: "A foldable home option." },
    ],
    faqs: [
      { question: "What wavelengths does it use?", answer: "660 nm red and 850 nm near-infrared." },
      { question: "What modes are there?", answer: "Constant wave, 10 Hz pulse and 40 Hz pulse, with five intensity levels." },
      { question: "How does it pack away?", answer: "It folds to 103 × 18 × 31.5 cm." },
    ],
    relatedProductIds: ["thrum-lite-massage-gun", "frostfire-pad-cold-heat-therapy-pad", "luma-go-portable-red-light-stand"],
  },

  /* ---------------- Frostfire pad ---------------- */

  "frostfire-pad-cold-heat-therapy-pad": {
    id: "frostfire-pad-cold-heat-therapy-pad",
    subtitle: "Wearable Cold, Heat & Red Light Therapy Pad",
    tagline: "A semiconductor pad that cools, heats, vibrates and delivers 660 / 850 nm red light, with no ice needed.",
    overview: [
      "The Frostfire Pad is a wearable semiconductor pad combining rapid cooling, rapid heating, vibration massage and red / infrared light (660 nm + 850 nm) in one device, without needing ice.",
      "Four adjustable temperature levels span 3 °C to 45 °C. A flexible pad and elastic body straps hold it to the lower back, torso or thigh.",
      "It runs at 42 W from a 7.4 V / 5,000 mAh rechargeable battery with 5 V / 2 A Type-C charging, and weighs 1.2 kg.",
    ],
    mechanismOfAction: {
      heading: "Thermoelectric Cooling & Heating with Light",
      description: "A semiconductor (thermoelectric) pad actively cools or heats the contact surface, while red / near-infrared LEDs and a vibration motor add further modes.",
      points: [
        "Active thermoelectric cooling and heating, no ice required.",
        "Four temperature levels between 3 °C and 45 °C.",
        "Red light at 660 nm + 850 nm.",
        "Vibration massage mode.",
      ],
    },
    features: [
      { title: "Four Modes in One", description: "Cold, heat, vibration and red light.", iconName: "Layers" },
      { title: "No Ice Needed", description: "Active thermoelectric cooling and heating.", iconName: "ThermometerSnowflake" },
      { title: "Wearable", description: "Elastic body straps for lower back, torso and thigh.", iconName: "Move" },
      { title: "Rechargeable", description: "7.4 V / 5,000 mAh battery with 5 V / 2 A Type-C input.", iconName: "BatteryCharging" },
    ],
    benefits: [
      { title: "Wide Temperature Range", description: "3 °C to 45 °C in four levels.", metric: "3–45 °C" },
      { title: "Light & Portable", description: "1.2 kg and rechargeable.", metric: "1.2 kg" },
    ],
    specGroups: [
      {
        category: "Specifications",
        items: [
          { label: "Therapy Modes", value: "Rapid cold, rapid heat, vibration massage, red light (660 nm + 850 nm)" },
          { label: "Temperature Settings", value: "4 adjustable levels, 3 °C to 45 °C" },
          { label: "Rated Power", value: "42 W" },
          { label: "Battery / Input", value: "7.4 V / 5,000 mAh rechargeable; 5 V / 2 A Type-C" },
          { label: "Dimensions", value: "335 × 315 × 50 mm" },
          { label: "Weight", value: "1.2 kg" },
        ],
      },
    ],
    whatsIncluded: ["Frostfire Pad", "Elastic body straps", "Type-C charging cable"],
    protocol: protocol(
      "As advised by your wellness professional",
      [
        { step: "Set up", instruction: "Fit the pad with the straps and choose a mode and temperature." },
        { step: "Session", instruction: "Stay relaxed and check the skin regularly during use." },
        { step: "Finish", instruction: "Remove the pad, switch off and recharge." },
      ],
      ["Use over clean, dry skin and start at a moderate temperature.", "Follow the supplied instructions."],
    ),
    suitableEnvironments: SPACES,
    faqs: [
      { question: "Does it need ice?", answer: "No. It uses an active semiconductor system to cool and heat." },
      { question: "What temperatures does it reach?", answer: "Four levels between 3 °C and 45 °C." },
      { question: "How does it charge?", answer: "5 V / 2 A over Type-C." },
    ],
    relatedProductIds: ["thrum-lite-massage-gun", "aurora-wrap-red-light-therapy-blanket", "pulsewave-go-wireless-air-compression-boots"],
  },

  /* ---------------- Frostfire joint wrap ---------------- */
  // Facts below come from the product artwork (modes, controls, 420 × 240 mm).
  // TODO: confirm temperature range, power, battery and weight with the supplier and add them.

  "frostfire-joint-wrap": {
    id: "frostfire-joint-wrap",
    subtitle: "Wearable Cold, Heat & Infrared Therapy Wrap",
    tagline: "A strap-on joint wrap that switches between cold, heat and infrared at the touch of a button.",
    overview: [
      "The Frostfire Joint Wrap brings cold, heat and infrared into one wearable wrap. It sits around the knee and is held in place by an adjustable strap with a metal buckle, so the user can stay seated and relaxed during a session.",
      "A vented thermal module sits on the outside of the wrap, with a separate control unit below it. Cold, heat and infrared each have their own button, alongside power and status indicators.",
      "It measures 420 × 240 mm and is designed as a compact add-on for recovery rooms, treatment rooms and home routines.",
    ],
    mechanismOfAction: {
      heading: "Cold, Heat & Infrared in One Wrap",
      description: "A thermal module on the wrap cools or warms the contact area, and an infrared mode adds gentle warmth, all selected from the on-wrap control unit.",
      points: [
        "Three modes: cold, heat and infrared.",
        "Vented thermal module on the outside of the wrap.",
        "One-touch control unit with a button per mode.",
        "Adjustable strap with metal buckle for a secure fit.",
      ],
    },
    features: [
      { title: "Three Modes in One", description: "Cold, heat and infrared from a single wrap.", iconName: "Layers" },
      { title: "One-Touch Controls", description: "A dedicated button for each mode on the control unit.", iconName: "ThermometerSnowflake" },
      { title: "Wearable Fit", description: "Adjustable strap and buckle wrap around the knee.", iconName: "Move" },
    ],
    benefits: [
      { title: "Compact Size", description: "Small enough for a treatment-room drawer or a gym bag.", metric: "420 × 240 mm" },
      { title: "Versatile", description: "Switch between cold, heat and infrared in one session.", metric: "3 modes" },
    ],
    specGroups: [
      {
        category: "Specifications",
        items: [
          { label: "Therapy Modes", value: "Cold, heat, infrared" },
          { label: "Controls", value: "On-wrap control unit with mode and power buttons" },
          { label: "Fit", value: "Adjustable strap with metal buckle" },
          { label: "Dimensions", value: "420 × 240 mm" },
        ],
      },
    ],
    whatsIncluded: ["Frostfire Joint Wrap with control unit", "Adjustable strap"],
    protocol: protocol(
      "As advised by your wellness professional",
      [
        { step: "Set up", instruction: "Fit the wrap around the joint, tighten the strap and choose a mode." },
        { step: "Session", instruction: "Stay relaxed and check the skin regularly during use." },
        { step: "Finish", instruction: "Switch off, remove the wrap and store it flat." },
      ],
      ["Use over clean, dry skin and start on a gentle setting.", "Follow the supplied instructions."],
    ),
    suitableEnvironments: SPACES,
    faqs: [
      { question: "Which modes does it have?", answer: "Cold, heat and infrared, each with its own button." },
      { question: "How does it stay in place?", answer: "An adjustable strap with a metal buckle holds it around the joint." },
      { question: "How big is it?", answer: "420 × 240 mm." },
    ],
    relatedProductIds: ["frostfire-pad-cold-heat-therapy-pad", "thrum-lite-massage-gun", "aurora-wrap-red-light-therapy-blanket"],
  },
};
