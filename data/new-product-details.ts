import type { ProductDetail, ProductFaq, ProductFeature, ProductSpecGroup } from "./products-data";

/**
 * Detail pages for the products added in the November 2026 catalogue refresh.
 *
 * Specs come from the supplier material the client shared on 19 Nov 2026 (WEBSITE UPDATES folder):
 * Halo 1A = FBG-1T11A catalogue page, Halo 2A = FBG-281 catalogue page, Halo 2B = MSTAR 2-seater price sheet,
 * Halo 4A = FRB-4T3 catalogue page, Arctic Cube = GUO nitrogen chamber sheet, Serene Lounge Lite =
 * Hightop HY-6441, Serene 360 Swivel = Medior MD-88828D. Products without a spec sheet yet
 * (`specsPending`) describe only what is confirmed and say full specs come with the quote; never
 * invent figures for them.
 *
 * FAQs are written as the questions people actually search, answered in the first sentence
 * (they feed the FAQPage structured data). Wellness wording only: no treatment claims, no prices.
 */

type Family = "sauna" | "plunge" | "cryo" | "chair" | "compression" | "gun" | "sonic";

const FAMILY: Record<
  Family,
  {
    duration: string;
    frequency: string;
    preparation: string[];
    steps: { step: string; instruction: string }[];
    safety: string;
    environments: { type: string; description: string }[];
    safetyFaq: ProductFaq;
    deliveryFaq: ProductFaq;
  }
> = {
  sauna: {
    duration: "15 to 30 minutes, building up gradually",
    frequency: "As desired, within the supplied guidance",
    preparation: ["Drink water before your session.", "Preheat the cabin for 10 to 15 minutes."],
    steps: [
      { step: "Warm up", instruction: "Sit comfortably and let the infrared warmth build." },
      { step: "Relax", instruction: "Stay for your chosen time, leaving the cabin if you feel unwell." },
      { step: "Cool down", instruction: "Rest, rehydrate and cool down gradually afterwards." },
    ],
    safety:
      "Sauna use is not suitable for everyone. Consult a medical professional first, especially if you are pregnant, have a heart or blood-pressure condition, or take medication that affects heat tolerance.",
    environments: [
      { type: "Private Residences", description: "A personal sauna for a spare room, bedroom corner, bathroom or home gym." },
      { type: "Spas & Wellness Studios", description: "A single-guest cabin that fits treatment rooms with limited space." },
      { type: "Hotels & Serviced Apartments", description: "An in-suite wellness amenity that runs on a standard power point." },
    ],
    safetyFaq: {
      question: "Is the {name} infrared sauna safe for everyone?",
      answer:
        "No. Infrared sauna use, including in the {name}, is not suitable for everyone. Speak to a medical professional first if you are pregnant, have a heart or blood-pressure condition, or take medication that affects how you handle heat.",
    },
    deliveryFaq: {
      question: "Does GreenPulse Wellness deliver and install the {name}?",
      answer:
        "Yes. GreenPulse Wellness delivers, assembles and tests the {name}, and confirms the space and power point with you before delivery.",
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
    safetyFaq: {
      question: "Is the {name} cold plunge safe for everyone?",
      answer:
        "No. Cold-water immersion in the {name} or any plunge is not suitable for everyone. Speak to a medical professional first, especially if you have a heart or circulation condition, and never plunge alone.",
    },
    deliveryFaq: {
      question: "Does GreenPulse Wellness install the {name}?",
      answer:
        "Yes. GreenPulse Wellness delivers the {name} and its chiller, sets them up and confirms the power, water fill and drainage with you before delivery.",
    },
  },
  cryo: {
    duration: "Short sessions of a few minutes, set by the trained operator",
    frequency: "Per your operator's programme",
    preparation: [
      "Operate the chamber only with a trained operator, following the supplied training and safety procedures.",
      "Make sure the room has the power supply, ventilation and liquid nitrogen supply specified for the unit.",
    ],
    steps: [
      { step: "Screen", instruction: "The operator checks the guest is suitable and dressed in the required protective wear." },
      { step: "Session", instruction: "The guest enters the chamber for the time set by the operator, who monitors throughout." },
      { step: "Recover", instruction: "The guest exits and warms up gradually." },
    ],
    safety:
      "Cryotherapy is not suitable for everyone. Guests should be screened by the operator and consult a medical professional first, especially with a heart, circulation or respiratory condition. The chamber needs a trained operator and a room with the specified power, ventilation and nitrogen supply.",
    environments: [
      { type: "Wellness & Longevity Centres", description: "A signature cold-therapy service for members and guests." },
      { type: "Sports & Performance Facilities", description: "A recovery station for athletes and teams, run by trained staff." },
      { type: "Premium Gyms & Recovery Studios", description: "A standout membership add-on alongside saunas and plunges." },
    ],
    safetyFaq: {
      question: "Is cryotherapy in the {name} safe for everyone?",
      answer:
        "No. Cryotherapy is not suitable for everyone. Before using the {name}, every guest should be screened by the trained operator and check with a medical professional first, especially with a heart, circulation or respiratory condition.",
    },
    deliveryFaq: {
      question: "What does a site need to install the {name}?",
      answer:
        "A trained operator, a ventilated room, the specified power supply and a liquid nitrogen supply. GreenPulse Wellness reviews the site with you before installation.",
    },
  },
  chair: {
    duration: "15 to 30 minutes per session, or as set by the auto timer",
    frequency: "As desired, within the supplied guidance",
    preparation: [
      "Place the chair on a level floor with enough clearance to recline.",
      "Sit back fully before starting a programme.",
    ],
    steps: [
      { step: "Settle in", instruction: "Sit back and choose a massage mode from the controller." },
      { step: "Adjust", instruction: "Fine-tune the intensity, heat and recline to suit you." },
      { step: "Finish", instruction: "Let the timer end the session, then rise slowly." },
    ],
    safety:
      "Massage chairs are not suitable for everyone. Consult a medical professional before use, especially if you are pregnant, have a pacemaker or medical implant, an injury, or a spinal condition, and follow the supplied instructions.",
    environments: [
      { type: "Private Residences", description: "A relaxing chair for living rooms, bedrooms and home lounges." },
      { type: "Hotels, Lounges & Waiting Areas", description: "A comfortable amenity for guests and visitors." },
      { type: "Senior Living", description: "Easy-to-use relaxation seating for shared lounges." },
    ],
    safetyFaq: {
      question: "Who should not use the {name}?",
      answer:
        "Speak to a medical professional before using the {name} if you are pregnant, have a pacemaker or other medical implant, a recent injury or a spinal condition.",
    },
    deliveryFaq: {
      question: "Is delivery and setup included with the {name}?",
      answer: "Yes. GreenPulse Wellness delivers and positions the {name}, and shows you how to use the controls.",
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
    safetyFaq: {
      question: "Who should not use the {name}?",
      answer:
        "Speak to a medical professional before using the {name} if you are pregnant, or have a circulation, vein or skin condition, or a recent leg injury.",
    },
    deliveryFaq: {
      question: "Is training provided with the {name}?",
      answer: "Yes. GreenPulse Wellness shows you how to fit the {name} sleeves, choose modes and look after the system.",
    },
  },
  gun: {
    duration: "1 to 2 minutes per muscle area",
    frequency: "As desired, within the supplied guidance",
    preparation: ["Charge the device fully before first use.", "Choose the attachment that suits the area."],
    steps: [
      { step: "Start low", instruction: "Begin on the lowest setting and glide over the muscle." },
      { step: "Adjust", instruction: "Increase the intensity only as far as feels comfortable." },
      { step: "Finish", instruction: "Avoid bones, joints and the front of the neck; stop if anything feels uncomfortable." },
    ],
    safety:
      "Not suitable for everyone. Consult a medical professional first if you are pregnant, have a medical implant, a blood-clotting condition or an injury, and never use over bones, joints or broken skin.",
    environments: [
      { type: "Gyms & Sports Teams", description: "A take-anywhere warm-up and cool-down tool." },
      { type: "Retail & Corporate Gifting", description: "A compact, giftable recovery product." },
      { type: "Private Use", description: "Fits a gym bag, desk drawer or travel kit." },
    ],
    safetyFaq: {
      question: "Where should you not use the {name}?",
      answer:
        "Keep the {name} away from bones, joints, the front of the neck and broken skin. Speak to a medical professional first if you are pregnant, have a medical implant, a blood-clotting condition or an injury.",
    },
    deliveryFaq: {
      question: "Can I order the {name} in bulk for a gym or for gifting?",
      answer: "Yes. GreenPulse Wellness supplies the {name} individually or in bulk for gyms, teams, retail and corporate gifting.",
    },
  },
  sonic: {
    duration: "1 to 2 minutes per area",
    frequency: "Daily, as part of your routine",
    preparation: ["Charge the device fully before first use.", "Start with clean, dry skin and choose the head for the area."],
    steps: [
      { step: "Start low", instruction: "Begin on the lowest intensity and glide the head slowly over the area." },
      { step: "Move", instruction: "Follow the contours of the face, scalp or shoulders, without pressing hard." },
      { step: "Finish", instruction: "Clean the head after use and stop if anything feels uncomfortable." },
    ],
    safety:
      "Not suitable for everyone. Keep away from the eyes, broken or irritated skin and recent cosmetic treatments, and consult a medical professional first if you are pregnant or have a medical implant or skin condition.",
    environments: [
      { type: "Private Use", description: "An everyday face and scalp massage at home or while travelling." },
      { type: "Retail & Corporate Gifting", description: "A boxed, giftable self-care product." },
    ],
    safetyFaq: {
      question: "Where should you not use the {name}?",
      answer:
        "Keep the {name} away from the eyes and from broken or irritated skin. Speak to a medical professional first if you are pregnant or have a medical implant or skin condition.",
    },
    deliveryFaq: {
      question: "Can I order the {name} in bulk for a spa or for gifting?",
      answer: "Yes. GreenPulse Wellness supplies the {name} individually or in bulk for spas, salons, retail and corporate gifting.",
    },
  },
};

const SPECS_PENDING_FAQ: ProductFaq = {
  question: "Where can I get the full {name} specifications?",
  answer: "Send an enquiry and we will share the full {name} specification sheet and photos with your quote.",
};

/**
 * Extra depth for each page: buying guidance, placement, care, range comparisons and more
 * customer questions. Merged into each detail() below. Same rules: no invented specs, no
 * treatment claims, no prices.
 */
type Extra = {
  overview?: string[];
  points?: string[];
  features?: ProductFeature[];
  benefits?: { title: string; description: string; metric?: string }[];
  environments?: { type: string; description: string }[];
  included?: string[];
  faqs?: ProductFaq[];
};

const PLUNGE_CARE_FAQS: ProductFaq[] = [
  {
    question: "How often should I change the water in the {name}?",
    answer:
      "It depends on how many people use it and how well the water is kept. Showering before each plunge, keeping the lid on and following the supplied water-care routine all help the water last longer. We walk you through the routine at handover.",
  },
  {
    question: "What temperature should I set the {name} to?",
    answer:
      "It is a personal choice, and it is best to start less cold and for less time, then build up gradually. Follow the guidance of your wellness professional; the {name} chiller lets you set and hold the temperature you choose.",
  },
  {
    question: "How long should you stay in the {name}?",
    answer:
      "Beginners usually start with very short plunges and build up slowly. Follow your wellness professional's advice, get out if you feel unwell, and never plunge alone.",
  },
];

const PLUNGE_FEATURES: ProductFeature[] = [
  { title: "Set-and-Hold Temperature", description: "Choose your water temperature on the chiller and it holds it between sessions.", iconName: "ThermometerSnowflake" },
  { title: "Planned Installation", description: "Power, water fill and drainage planned with you before delivery.", iconName: "Layers" },
  { title: "Handover & Care Routine", description: "We show you how to run the chiller and look after the water.", iconName: "ShieldCheck" },
];

const PLUNGE_ENVIRONMENTS = [
  { type: "Physio & Recovery Studios", description: "A cold station next to treatment and compression bays." },
  { type: "Hotels & Resorts", description: "A contrast-therapy amenity beside the sauna or pool." },
];

const CHAIR_FAQS: ProductFaq[] = [
  {
    question: "How long should a session in the {name} be?",
    answer: "Most people enjoy 15 to 30 minutes. Start with shorter, gentler sessions and let the auto timer end the programme.",
  },
  {
    question: "How do I clean the {name}?",
    answer: "Wipe the upholstery with a soft, slightly damp cloth and a mild cleaner, and keep the chair out of direct sunlight. Avoid harsh chemicals. We share care guidance at handover.",
  },
];

const GUN_FAQS: ProductFaq[] = [
  {
    question: "Should I use the {name} before or after a workout?",
    answer: "Both. Many people use a short, light session to warm up before training and a slower session to cool down afterwards.",
  },
  {
    question: "How do I charge and look after the {name}?",
    answer: "Charge it with the supplied cable, keep the attachments clean, and store it in a dry place. Don't use it while it is charging.",
  },
];

const EXTRA: Record<string, Extra> = {
  "halo-1a-infrared-sauna-single-full-spectrum": {
    overview: [
      "Because the Halo 1A warms you directly rather than heating a whole room of air, it is ready for a session after a short preheat and runs at temperatures that many people find easier and more comfortable than a traditional sauna.",
      "It makes a natural partner for a cold plunge such as the Arctic Flex or Arctic Ring if you want to build a contrast routine at home, and for compression boots after training.",
    ],
    benefits: [{ title: "Quiet Ritual", description: "Music, soft LED light and warmth make it easy to unwind.", metric: "Bluetooth" }],
    environments: [{ type: "Physio & Recovery Studios", description: "A compact warm-up cabin before hands-on sessions." }],
    included: ["Assembly and testing by our team", "Care and cleaning guidance"],
    faqs: [
      { question: "How long does an infrared sauna take to heat up?", answer: "Infrared cabins warm up much faster than traditional saunas. Allow a short preheat of around 10 to 15 minutes before your session." },
      { question: "How do I clean an infrared sauna?", answer: "Sit on a towel, wipe the bench and floor with a damp cloth after use, and leave the door open to air the cabin. Avoid harsh chemicals on the hemlock." },
      { question: "Can I put the Halo 1A in a bedroom or bathroom?", answer: "Yes, as long as there is a suitable power point and some ventilation. Keep it away from direct water spray in a bathroom. We check the spot with you before delivery." },
    ],
  },

  "arctic-flex-foldable-cold-plunge": {
    overview: [
      "If you are setting up a recovery corner at home, the Arctic Flex pairs naturally with a single-person infrared sauna such as the Halo 1 or Halo 1A for a heat-then-cold routine.",
      "Choose the Arctic Flex if you want a simple, space-friendly plunge for one; choose the Arctic Octa for a group, or the Arctic Steel and Arctic Barrel for a more premium look.",
    ],
    points: ["Sized for homes, studios and smaller gyms."],
    features: [
      { title: "Planned Installation", description: "Water fill, drainage and power planned with you before delivery.", iconName: "Layers" },
      { title: "Handover & Care Routine", description: "We show you how to look after the water.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Packs Away", description: "Deflate it and store it in its bag.", metric: "Portable" },
      { title: "Pairs with Heat", description: "Build a sauna-and-plunge routine at home.", metric: "Contrast" },
    ],
    environments: PLUNGE_ENVIRONMENTS,
    included: ["Setup by our team", "Water-care routine at handover"],
    faqs: [PLUNGE_CARE_FAQS[0], PLUNGE_CARE_FAQS[2]],
  },

  "arctic-octa-cold-plunge": {
    overview: [
      "Group plunges help busy floors move people through faster: teammates, training partners or friends can plunge together instead of queuing for a single tub.",
      "Pair it with a group sauna such as the Halo 3 for a shared contrast area, or with PulseWave compression for a full team recovery room.",
    ],
    points: ["Suits gyms, teams, events and spas with steady footfall."],
    features: [
      { title: "Planned Installation", description: "Water fill, drainage and power planned with you before delivery.", iconName: "Layers" },
      { title: "Handover & Care Routine", description: "We show you how to look after the water.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Faster Throughput", description: "4 to 8 people per session on busy floors.", metric: "Group" },
      { title: "Centrepiece Shape", description: "An eight-sided tub that stands out on a recovery floor.", metric: "Octagonal" },
    ],
    environments: PLUNGE_ENVIRONMENTS,
    included: ["Setup by our team", "Water-care routine at handover"],
    faqs: [
      { question: "Arctic Octa or Arctic Tub: which is better for a gym?", answer: "The Arctic Octa lets a group of 4 to 8 plunge together; the Arctic Tub is a full-size single tub with two-stage filtration. We can help you choose based on your footfall and space." },
      PLUNGE_CARE_FAQS[0], PLUNGE_CARE_FAQS[2],
    ],
  },

  "arctic-steel-stainless-steel-cold-plunge-tub": {
    overview: [
      "Stainless steel suits wet, high-use environments and keeps its clean look over time, so the Arctic Steel works as well on a hotel pool deck or spa floor as in a private home gym.",
      "It pairs well with the Halo saunas for contrast therapy and gives a more premium finish than a composite tub.",
    ],
    points: ["A premium finish suited to spas, hotels and high-end homes."],
    features: [
      { title: "Planned Installation", description: "Water fill, drainage and power planned with you before delivery.", iconName: "Layers" },
      { title: "Handover & Care Routine", description: "We show you how to look after the water.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Built to Last", description: "Stainless steel suits wet, busy recovery areas.", metric: "Durable" },
      { title: "Made to Size", description: "The size can be customised for your space.", metric: "Custom" },
    ],
    environments: PLUNGE_ENVIRONMENTS,
    included: ["Installation by our team", "Water-care routine at handover"],
    faqs: [
      { question: "Arctic Steel or Arctic Barrel Steel: which should I choose?", answer: "The Arctic Steel is an oval stainless tub you lie back in; the Arctic Barrel Steel is an upright stainless plunge with its chiller, heater and handrails built in, which takes less floor space." },
      PLUNGE_CARE_FAQS[0], PLUNGE_CARE_FAQS[2],
    ],
  },

  "arctic-barrel-cold-plunge-drum": {
    overview: [
      "Barrel plunges are popular at resorts and wellness retreats because they look at home outdoors, next to a sauna cabin, pool or garden, and take up little floor space.",
      "Pair it with a timber sauna for a Nordic-style contrast area. For a modern gym or pool deck, the Arctic Barrel Steel gives the same upright plunge in stainless steel.",
    ],
    points: ["Deep, upright immersion in a small floor area."],
    features: PLUNGE_FEATURES,
    benefits: [
      { title: "Resort Look", description: "A natural fit beside saunas, pools and gardens.", metric: "Outdoor-Friendly" },
      { title: "Deep Immersion", description: "An upright tub for a full-depth plunge.", metric: "Deep" },
    ],
    environments: [
      { type: "Resorts & Wellness Retreats", description: "A striking outdoor plunge next to a sauna or pool." },
      ...PLUNGE_ENVIRONMENTS,
    ],
    included: ["Installation and chiller setup by our team", "Water-care routine at handover"],
    faqs: [
      { question: "Can a barrel cold plunge be placed outdoors?", answer: "Yes, barrel plunges are popular outdoors. Tell us the location and we will plan shade, power, water and drainage." },
      ...PLUNGE_CARE_FAQS,
    ],
  },

  "arctic-barrel-steel-cold-plunge-drum": {
    overview: [
      "Stainless steel shrugs off splashes, pool chemicals and heavy daily use, which is why steel plunges are a common sight on hotel pool decks and in performance gyms.",
      "Pair it with a Halo sauna for contrast therapy, or choose the wood-clad Arctic Barrel for the same upright plunge with a warmer, resort look.",
    ],
    points: ["Deep, upright immersion in a small floor area."],
    features: PLUNGE_FEATURES,
    benefits: [
      { title: "Built for Busy Spaces", description: "Stainless steel suits wet, high-use areas.", metric: "Durable" },
      { title: "Deep Immersion", description: "An upright tub for a full-depth plunge.", metric: "Deep" },
    ],
    environments: [
      { type: "Hotel Pools & Spas", description: "A clean, modern plunge beside the pool or in the thermal suite." },
      ...PLUNGE_ENVIRONMENTS,
    ],
    included: ["Installation and chiller setup by our team", "Water-care routine at handover"],
    faqs: [
      { question: "Arctic Barrel Steel or Arctic Barrel (wood): which should I choose?", answer: "Both are upright plunges with a built-in chiller. The steel version is a single all-in-one unit that can also heat the water; the wood version is a red pine drum with steps and a separate chiller under them, suited to spa gardens, resorts and sauna areas." },
      ...PLUNGE_CARE_FAQS,
    ],
  },

  "arctic-cube-cryotherapy-chamber": {
    overview: [
      "For operators, the Arctic Cube turns a few square metres into a premium, bookable service: sessions are short, so one chamber can see many guests across a day.",
      "Pair it with saunas, cold plunges and compression to build a complete heat-cold-recovery journey, a format many longevity and performance centres use.",
    ],
    benefits: [{ title: "Short Sessions", description: "A few minutes per guest keeps throughput high.", metric: "High Throughput" }],
    environments: [{ type: "Longevity & Medical-Wellness Clinics", description: "A premium addition to a structured wellness programme." }],
    included: ["Site review and installation by our team", "Operator training at handover"],
    faqs: [
      { question: "How long is a session in the {name}?", answer: "Sessions are short, typically a few minutes, and the trained operator sets the time for each guest." },
      { question: "What should guests wear in the {name}?", answer: "Guests wear the protective items the operator specifies, such as gloves, socks and footwear, and must be completely dry. The operator checks this before every session." },
      { question: "Is the Arctic Cube suitable for a gym?", answer: "Yes, for gyms with a trained operator, a ventilated room and a liquid nitrogen supply. Many gyms offer it as a premium add-on to memberships." },
    ],
  },

  "arctic-pod-mini-cryotherapy-chamber": {
    overview: [
      "A compact chamber lets smaller studios and clinics add cryotherapy as a premium service without redesigning their floor plan.",
      "Because sessions are only a few minutes long, one unit can serve many guests in a day, making it easy to add to an existing recovery menu alongside saunas, plunges and compression.",
    ],
    points: ["Operator monitoring for every session."],
    features: [
      { title: "Short Sessions", description: "A few minutes per guest.", iconName: "Zap" },
      { title: "Site Review", description: "We check power and ventilation before installation.", iconName: "ShieldCheck" },
      { title: "Operator Training", description: "Training for your staff at handover.", iconName: "Users" },
    ],
    benefits: [
      { title: "Premium Add-On", description: "A standout service for studios and clinics.", metric: "Signature" },
      { title: "High Throughput", description: "Short sessions let one unit serve many guests.", metric: "Many / Day" },
    ],
    environments: [{ type: "Boutique Studios & Clinics", description: "Cryotherapy without a large dedicated room." }],
    included: ["Site review and installation by our team", "Operator training at handover"],
    faqs: [
      { question: "How long is a session in the {name}?", answer: "Sessions are short, typically a few minutes, set by the trained operator." },
      { question: "What should guests wear in the {name}?", answer: "Guests wear the protective items the operator specifies and must be completely dry. The operator checks this before every session." },
      { question: "Can a mini cryotherapy chamber fit in a small clinic?", answer: "That is what it is designed for. Share your room size and we will confirm the fit, power and ventilation." },
    ],
  },

  "serene-classic-massage-chair": {
    overview: [
      "It is a good fit for families who want a dependable chair everyone can use, and for businesses that want a comfortable amenity in a lounge or waiting area without the footprint or complexity of a flagship robotic chair.",
      "If space is tight, look at the compact Serene Lounge Lite; for a designer swivel chair, the Serene 360 Swivel; and for the most advanced massage, the Serene Elite.",
    ],
    points: ["Simple enough for every member of the household."],
    features: [
      { title: "Easy Controller", description: "Clear controls that anyone can use.", iconName: "Monitor" },
      { title: "Comfortable Upholstery", description: "Soft, easy-to-wipe finish.", iconName: "Sparkles" },
      { title: "Delivered & Set Up", description: "Positioned and demonstrated by our team.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Family-Friendly", description: "One chair the whole household can use.", metric: "All Ages" },
      { title: "Business-Ready", description: "A comfortable amenity for lounges and waiting areas.", metric: "Lounge" },
    ],
    environments: [{ type: "Corporate Offices", description: "A break-room chair for a quick reset during the day." }],
    included: ["Delivery, positioning and demonstration by our team"],
    faqs: [
      { question: "Is the Serene Classic suitable for an office?", answer: "Yes. A full-body chair in a break room gives staff a quick, easy way to relax during the day." },
      ...CHAIR_FAQS,
    ],
  },

  "serene-lounge-lite-massage-chair": {
    overview: [
      "It is a natural choice for senior living rooms, bedrooms and small apartments, and for hotels or clinics that want a comfortable massage seat without giving up floor space.",
      "Pair it with PulseWave compression boots or a Frostfire pad for a complete comfort corner.",
    ],
    benefits: [{ title: "Choose Your Colour", description: "Other materials and colours available.", metric: "Custom" }],
    included: ["Delivery and demonstration by our team"],
    faqs: [
      { question: "Can I move the Serene Lounge Lite between rooms?", answer: "Yes. At 9.1 kg it is light enough to reposition by hand." },
      { question: "Serene Lounge Lite or Serene 360 Swivel: which should I choose?", answer: "The Lounge Lite is a light, compact armchair with kneading, heat and airbags; the 360 Swivel is a larger reclining lounge chair on a rotating base with more massage modes." },
      ...CHAIR_FAQS,
    ],
  },

  "serene-360-swivel-massage-chair": {
    overview: [
      "Unlike a bulky robotic chair, it looks like a piece of designer furniture, so it fits naturally into living rooms, hotel suites and executive lounges where appearance matters as much as comfort.",
    ],
    benefits: [{ title: "Full Experience", description: "Massage, sound, scent and recline in one chair.", metric: "Multi-Sensory" }],
    included: ["Delivery, positioning and demonstration by our team"],
    faqs: [
      { question: "Is the Serene 360 Swivel good for a hotel suite?", answer: "Yes. It looks like a designer armchair, swivels to face the room and adds massage, Bluetooth sound and scent, which suits suites and executive lounges." },
      ...CHAIR_FAQS,
    ],
  },

  "pulsewave-recover-air-compression-recovery-system": {
    overview: [
      "Sessions need no effort from the user: sit or lie back, zip the sleeves, choose a setting and relax, which makes compression one of the easiest recovery services to run on a busy floor.",
      "It pairs well with a sauna and cold plunge for a full recovery circuit, or with a massage chair in a relaxation lounge.",
    ],
    points: ["Relax hands-free while the system runs."],
    features: [
      { title: "Hands-Free Sessions", description: "Sit back and relax while it runs.", iconName: "Armchair" },
      { title: "Shared-Use Friendly", description: "Washable lining for busy studios.", iconName: "Users" },
      { title: "Setup & Training", description: "We show your team how to fit and clean the sleeves.", iconName: "ShieldCheck" },
    ],
    benefits: [{ title: "Easy to Run", description: "Little staff time per session.", metric: "Low Effort" }],
    environments: [{ type: "Senior Living", description: "A gentle, seated leg-comfort session in a lounge." }],
    included: ["Setup and training by our team"],
    faqs: [
      { question: "How do I clean compression boots between users?", answer: "Remove and wash the inner lining as directed, and wipe the outer sleeves with a mild cleaner. We share a cleaning routine at handover." },
      { question: "Can I use compression boots every day?", answer: "Many people use them regularly as part of their recovery routine. Follow the supplied guidance and speak to a medical professional if you have any health conditions." },
      { question: "Are compression boots good for a gym or physio studio?", answer: "Yes. They are easy to run, need little staff time and suit post-training or post-session relaxation." },
    ],
  },

  "thrum-mini-massage-gun": {
    overview: [
      "Mini massage guns are ideal for quick sessions before and after a workout, at the desk, or when travelling, when a full-size gun would be too bulky.",
      "For deeper, longer sessions, look at the full-size Thrum Pro or Thrum Deep; for a gentle sonic massager for the face and scalp, the Thrum Mini Sonic.",
    ],
    points: ["Ideal for quick warm-ups and cool-downs."],
    features: [
      { title: "Travel-Friendly", description: "Fits a carry-on, gym bag or drawer.", iconName: "Move" },
      { title: "Gift-Ready", description: "A popular choice for corporate and retail gifting.", iconName: "Award" },
      { title: "Bulk Supply", description: "Available for gyms, teams and retail.", iconName: "Users" },
    ],
    benefits: [{ title: "Gift-Ready", description: "Popular for corporate and retail gifting.", metric: "Gifting" }],
    environments: [{ type: "Corporate Offices", description: "A desk-side tool for a quick reset." }],
    faqs: [
      { question: "Is the {name} as good as a full-size massage gun?", answer: "It gives the same type of percussive massage in a smaller, lighter body, which suits quick sessions and travel. For longer, deeper sessions a full-size gun such as the Thrum Pro or Thrum Deep may suit you better." },
      ...GUN_FAQS,
    ],
  },

  "thrum-mini-sonic-massage-gun": {
    overview: [
      "It is a natural partner for an LED face mask in a home or spa skincare routine, and a thoughtful gift for anyone who wants a few calm minutes of self-care each day.",
      "For muscle recovery after training, look at the Thrum Mini or the full-size Thrum Pro and Thrum Deep instead.",
    ],
    points: ["Easy to fit into a morning or evening routine."],
    features: [
      { title: "Travel-Friendly", description: "Small enough for a washbag or carry-on.", iconName: "Move" },
      { title: "Gift-Ready", description: "Boxed, with a choice of three colours.", iconName: "Award" },
      { title: "Bulk Supply", description: "Available for spas, salons and retail.", iconName: "Users" },
    ],
    benefits: [{ title: "Gift-Ready", description: "Popular for retail and corporate gifting.", metric: "Gifting" }],
    environments: [{ type: "Spas & Salons", description: "A gentle face and scalp add-on to treatments." }],
    faqs: [
      { question: "Is the {name} a percussion massage gun?", answer: "No. It uses gentle sonic vibration rather than percussive strokes, so it suits the face, scalp and neck. For deep muscle work after training, a percussion gun such as the Thrum Mini or Thrum Pro suits better." },
      GUN_FAQS[1],
    ],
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
  specGroups: ProductSpecGroup[];
  /** No supplier spec sheet yet: adds a "shared with your quote" row and FAQ. */
  specsPending?: boolean;
  included: string[];
  environments?: { type: string; description: string }[];
  faqs: ProductFaq[];
  keywords: string[];
  related: string[];
};

/** Short product names used to make shared questions product-specific ("{name}"). */
const NAME: Record<string, string> = {
  "halo-1a-infrared-sauna-single-full-spectrum": "Halo 1A",
  "halo-2-infrared-sauna-2-person-full-spectrum": "Halo 2",
  "halo-2a-infrared-sauna-2-person-full-spectrum": "Halo 2A",
  "halo-2b-infrared-sauna-2-person-black": "Halo 2B",
  "halo-4a-infrared-sauna-4-person-black": "Halo 4A",
  "arctic-ring-1a-round-cold-plunge": "Arctic Ring 1A",
  "arctic-flex-foldable-cold-plunge": "Arctic Flex",
  "arctic-octa-cold-plunge": "Arctic Octa",
  "arctic-steel-stainless-steel-cold-plunge-tub": "Arctic Steel",
  "arctic-barrel-cold-plunge-drum": "Arctic Barrel",
  "arctic-barrel-steel-cold-plunge-drum": "Arctic Barrel Steel",
  "arctic-cube-cryotherapy-chamber": "Arctic Cube",
  "arctic-pod-mini-cryotherapy-chamber": "Arctic Pod",
  "serene-classic-massage-chair": "Serene Classic",
  "serene-lounge-lite-massage-chair": "Serene Lounge Lite",
  "serene-360-swivel-massage-chair": "Serene 360 Swivel",
  "pulsewave-recover-air-compression-recovery-system": "PulseWave Recover",
  "thrum-mini-massage-gun": "Thrum Mini",
  "thrum-mini-sonic-massage-gun": "Thrum Mini Sonic",
};

const named = (faq: ProductFaq, name: string): ProductFaq => ({
  question: faq.question.replaceAll("{name}", name),
  answer: faq.answer.replaceAll("{name}", name),
});

function detail(o: Input): ProductDetail {
  const f = FAMILY[o.family];
  const x = EXTRA[o.id] ?? {};
  const name = NAME[o.id];
  return {
    id: o.id,
    subtitle: o.subtitle,
    tagline: o.tagline,
    overview: [...o.overview, ...(x.overview ?? [])],
    mechanismOfAction: { heading: o.heading, description: o.mechanism, points: [...o.points, ...(x.points ?? [])] },
    features: [...o.features, ...(x.features ?? [])],
    benefits: [...o.benefits, ...(x.benefits ?? [])],
    specGroups: o.specsPending
      ? [...o.specGroups, { category: "Full Specifications", items: [{ label: "Dimensions, power and materials", value: "Shared with your quote" }] }]
      : o.specGroups,
    whatsIncluded: [...o.included, ...(x.included ?? [])],
    protocol: {
      recommendedDuration: f.duration,
      frequency: f.frequency,
      preparation: f.preparation,
      protocolSteps: f.steps,
      contraindications: [f.safety],
    },
    suitableEnvironments: [...(o.environments ?? f.environments), ...(x.environments ?? [])],
    faqs: [...o.faqs, ...(x.faqs ?? []), f.safetyFaq, f.deliveryFaq, ...(o.specsPending ? [SPECS_PENDING_FAQ] : [])].map((q) =>
      named(q, name),
    ),
    relatedProductIds: o.related,
    keywords: o.keywords,
  };
}

export const newProductDetails: Record<string, ProductDetail> = {
  /* ---------------------------------------------------------------- */
  /* Halo 1A — FBG-1T11A                                               */
  /* ---------------------------------------------------------------- */
  "halo-1a-infrared-sauna-single-full-spectrum": detail({
    id: "halo-1a-infrared-sauna-single-full-spectrum",
    family: "sauna",
    subtitle: "1-Person Infrared Sauna with Red Light Therapy Panel",
    tagline: "Your own infrared sauna in a 90 × 90 cm corner, with a built-in red light panel.",
    overview: [
      "The Halo 1A is a one-person infrared sauna cabin that fits in a 90 × 90 cm footprint and stands 190 cm tall, so it slips into a bedroom corner, bathroom, home gym or small treatment room without building work.",
      "The cabin is built from hemlock inside and out, a pale, straight-grained wood that stays stable with heat and humidity and gives the cabin a calm, natural feel. A clear tempered glass front keeps the space feeling open.",
      "Warmth comes from infrared heating panels on the walls and a red light heating tube at leg level, joined by a dedicated red light therapy panel, so one session combines radiant infrared warmth with red light.",
      "A touch control panel sets the temperature and timer and connects to your phone over Bluetooth, with FM radio, USB and AUX inputs playing through the built-in stereo speaker. An LED flat lamp lights the cabin. The whole unit draws 1,590 W.",
    ],
    heading: "Radiant Infrared Warmth plus Red Light",
    mechanism:
      "Infrared heating panels and a red light heating tube emit radiant warmth that the body absorbs directly, creating a comfortable sweat at lower air temperatures than a traditional steam or rock sauna. A separate red light therapy panel adds red light during the session.",
    points: [
      "Radiant heat warms the body directly instead of only heating the air.",
      "Lower cabin temperatures keep sessions comfortable to breathe in.",
      "Red light heating tube adds warmth at leg and foot level.",
      "Dedicated red light therapy panel combines heat and light in one session.",
    ],
    features: [
      { title: "Infrared Heating Panels", description: "Wall-mounted panels surround you with even, radiant warmth.", iconName: "Flame" },
      { title: "Red Light Heating Tube", description: "A low-mounted tube warms the legs and feet.", iconName: "Sun" },
      { title: "Red Light Therapy Panel", description: "A dedicated red light panel built into the cabin.", iconName: "Sparkles" },
      { title: "Hemlock Inside & Out", description: "Natural hemlock interior and exterior.", iconName: "Trees" },
      { title: "Touch Control Panel", description: "Set temperature and timer; Bluetooth, FM, USB and AUX audio.", iconName: "Sliders" },
      { title: "Stereo Speaker & LED Lamp", description: "Built-in sound and an LED flat lamp.", iconName: "Speaker" },
      { title: "Clear Tempered Glass", description: "A glass front that keeps the small cabin feeling open.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Fits a Corner", description: "A full sauna cabin in a 90 × 90 cm footprint.", metric: "90 × 90 cm" },
      { title: "Heat + Red Light", description: "Infrared warmth and red light in the same session.", metric: "2-in-1" },
      { title: "Home-Friendly Power", description: "1,590 W, planned with you for a standard home supply.", metric: "1,590 W" },
    ],
    specGroups: [
      {
        category: "Cabin",
        items: [
          { label: "Capacity", value: "1 person" },
          { label: "Cabin Size", value: "900 × 900 × 1900 mm (W × D × H)" },
          { label: "Interior Wood", value: "Hemlock" },
          { label: "Exterior Wood", value: "Hemlock" },
          { label: "Front", value: "Clear tempered glass" },
        ],
      },
      {
        category: "Heating & Light",
        items: [
          { label: "Heating", value: "Infrared heating panels and red light heating tube" },
          { label: "Light Therapy", value: "Red light therapy panel" },
          { label: "Power", value: "1,590 W" },
        ],
      },
      {
        category: "Controls & Comfort",
        items: [
          { label: "Control", value: "Touch control panel" },
          { label: "Audio", value: "Bluetooth, FM, USB and AUX; stereo speaker" },
          { label: "Lighting", value: "LED flat lamp" },
        ],
      },
    ],
    included: ["Halo 1A infrared sauna cabin", "Touch control panel", "Red light therapy panel", "User manual"],
    faqs: [
      {
        question: "How much space does the Halo 1A infrared sauna need?",
        answer: "The cabin measures 900 × 900 mm and 1900 mm tall, so it fits in a room corner. Leave a little clearance around it for ventilation and the door.",
      },
      {
        question: "How much power does a one-person infrared sauna use?",
        answer: "The Halo 1A is rated at 1,590 W. GreenPulse Wellness confirms the power point with you before delivery.",
      },
      {
        question: "What is the difference between an infrared sauna and a traditional sauna?",
        answer: "An infrared sauna warms your body directly with radiant heat, so it runs at lower air temperatures than a traditional rock or steam sauna and many people find it easier to breathe in.",
      },
      {
        question: "Does the Halo 1A have red light therapy?",
        answer: "Yes. Alongside the infrared heating panels it has a red light heating tube and a dedicated red light therapy panel.",
      },
      {
        question: "Can I play music in the sauna?",
        answer: "Yes. The touch control panel connects over Bluetooth and also has FM radio, USB and AUX inputs, playing through the built-in stereo speaker.",
      },
      {
        question: "Halo 1 or Halo 1A: which single-person sauna should I choose?",
        answer: "Both fit one person in a 90 × 90 cm footprint. The Halo 1A adds a red light heating tube and a red light therapy panel; ask us and we will compare both for your room.",
      },
    ],
    keywords: [
      "1 person infrared sauna",
      "single person infrared sauna India",
      "home infrared sauna",
      "infrared sauna with red light therapy",
      "hemlock infrared sauna cabin",
      "small sauna for home",
      "Halo 1A",
    ],
    related: ["halo-1-infrared-sauna-single-full-spectrum", "halo-2-infrared-sauna-2-person-full-spectrum", "halo-2a-infrared-sauna-2-person-full-spectrum"],
  }),

  /* ---------------------------------------------------------------- */
  /* Halo 2 — FBG-2T11A (Nov 2026: client sheet says use this model,   */
  /* with specs matching the Halo 1A)                                  */
  /* ---------------------------------------------------------------- */
  "halo-2-infrared-sauna-2-person-full-spectrum": detail({
    id: "halo-2-infrared-sauna-2-person-full-spectrum",
    family: "sauna",
    subtitle: "2-Person Infrared Sauna with Red Light Therapy Panel",
    tagline: "A two-person infrared sauna in a 120 × 90 cm footprint, with a built-in red light panel.",
    overview: [
      "The Halo 2 is a two-person infrared sauna cabin that measures 120 cm wide, 90 cm deep and 190 cm tall, so two adults can sit side by side in a spare room, home gym, bathroom or small studio without building work.",
      "The cabin is built from hemlock inside and out, a pale, straight-grained wood that stays stable with heat and humidity and gives the cabin a calm, natural feel. A clear tempered glass front keeps the space feeling open.",
      "Warmth comes from infrared heating panels on the walls and a red light heating tube at leg level, joined by a dedicated red light therapy panel, so one session combines radiant infrared warmth with red light.",
      "A touch control panel sets the temperature and timer and connects to your phone over Bluetooth, with FM radio, USB and AUX inputs playing through the built-in stereo speaker. An LED flat lamp lights the cabin. The whole unit draws 1,890 W.",
    ],
    heading: "Radiant Infrared Warmth plus Red Light",
    mechanism:
      "Infrared heating panels and a red light heating tube emit radiant warmth that the body absorbs directly, creating a comfortable sweat at lower air temperatures than a traditional steam or rock sauna. A separate red light therapy panel adds red light during the session.",
    points: [
      "Radiant heat warms the body directly instead of only heating the air.",
      "Lower cabin temperatures keep sessions comfortable to breathe in.",
      "Red light heating tube adds warmth at leg and foot level.",
      "Dedicated red light therapy panel combines heat and light in one session.",
    ],
    features: [
      { title: "Infrared Heating Panels", description: "Wall-mounted panels surround both seats with even, radiant warmth.", iconName: "Flame" },
      { title: "Red Light Heating Tube", description: "A low-mounted tube warms the legs and feet.", iconName: "Sun" },
      { title: "Red Light Therapy Panel", description: "A dedicated red light panel built into the cabin.", iconName: "Sparkles" },
      { title: "Hemlock Inside & Out", description: "Natural hemlock interior and exterior.", iconName: "Trees" },
      { title: "Touch Control Panel", description: "Set temperature and timer; Bluetooth, FM, USB and AUX audio.", iconName: "Sliders" },
      { title: "Stereo Speaker & LED Lamp", description: "Built-in sound and an LED flat lamp.", iconName: "Speaker" },
      { title: "Clear Tempered Glass", description: "A glass front that keeps the cabin bright and open.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Room for Two", description: "Two adults side by side in a 120 × 90 cm footprint.", metric: "2 Persons" },
      { title: "Heat + Red Light", description: "Infrared warmth and red light in the same session.", metric: "2-in-1" },
      { title: "Planned Power", description: "1,890 W, with the power point confirmed with you before delivery.", metric: "1,890 W" },
    ],
    specGroups: [
      {
        category: "Cabin",
        items: [
          { label: "Capacity", value: "2 persons" },
          { label: "Cabin Size", value: "1200 × 900 × 1900 mm (W × D × H)" },
          { label: "Interior Wood", value: "Hemlock" },
          { label: "Exterior Wood", value: "Hemlock" },
          { label: "Front", value: "Clear tempered glass" },
        ],
      },
      {
        category: "Heating & Light",
        items: [
          { label: "Heating", value: "Infrared heating panels and red light heating tube" },
          { label: "Light Therapy", value: "Red light therapy panel" },
          { label: "Power", value: "1,890 W" },
        ],
      },
      {
        category: "Controls & Comfort",
        items: [
          { label: "Control", value: "Touch control panel" },
          { label: "Audio", value: "Bluetooth, FM, USB and AUX; stereo speaker" },
          { label: "Lighting", value: "LED flat lamp" },
        ],
      },
    ],
    included: ["Halo 2 infrared sauna cabin", "Touch control panel", "Red light therapy panel", "User manual"],
    faqs: [
      {
        question: "How much space does the Halo 2 infrared sauna need?",
        answer: "The cabin measures 1200 × 900 mm and 1900 mm tall. Leave a little clearance around it for ventilation and the door.",
      },
      {
        question: "Can two adults sit comfortably in the Halo 2?",
        answer: "Yes. The 120 cm wide cabin is designed for two people sitting side by side.",
      },
      {
        question: "How much power does a two-person infrared sauna use?",
        answer: "The Halo 2 is rated at 1,890 W. GreenPulse Wellness confirms the power point with you before delivery.",
      },
      {
        question: "Does the Halo 2 have red light therapy?",
        answer: "Yes. Alongside the infrared heating panels it has a red light heating tube and a dedicated red light therapy panel.",
      },
      {
        question: "Can I play music in the sauna?",
        answer: "Yes. The touch control panel connects over Bluetooth and also has FM radio, USB and AUX inputs, playing through the built-in stereo speaker.",
      },
      {
        question: "Halo 2 or Halo 2A: which two-person sauna should I choose?",
        answer: "Both seat two people in hemlock cabins. The Halo 2 adds a dedicated red light therapy panel in a 120 × 90 cm footprint; the Halo 2A is slightly deeper at 118 × 109 cm, with red light heating tubes, LED strip lighting and a resonance speaker. Ask us and we will compare both for your room.",
      },
    ],
    keywords: [
      "2 person infrared sauna",
      "two person infrared sauna India",
      "home infrared sauna for two",
      "infrared sauna with red light therapy",
      "hemlock infrared sauna cabin",
      "Halo 2",
    ],
    related: ["halo-1a-infrared-sauna-single-full-spectrum", "halo-2a-infrared-sauna-2-person-full-spectrum", "arctic-ring-round-cold-plunge"],
  }),

  /* ---------------------------------------------------------------- */
  /* Halo 2A — FBG-281                                                 */
  /* ---------------------------------------------------------------- */
  "halo-2a-infrared-sauna-2-person-full-spectrum": detail({
    id: "halo-2a-infrared-sauna-2-person-full-spectrum",
    family: "sauna",
    subtitle: "2-Person Full-Spectrum Infrared Sauna",
    tagline: "A full-spectrum infrared sauna for two, with red light heating tubes and soft LED lighting.",
    overview: [
      "The Halo 2A is a two-person full-spectrum infrared sauna cabin that measures 1180 × 1090 mm and stands 1950 mm tall, so it fits a spare room, home gym or treatment room without building work.",
      "It is built from hemlock inside and out, a pale, straight-grained wood that stays stable with heat and humidity. A clear tempered glass front keeps the cabin feeling open.",
      "Warmth comes from infrared heating panels and full-spectrum red light heating tubes, so two people can share a session at the same time.",
      "A touch control panel sets the temperature and timer and connects to your phone over Bluetooth, with FM radio and USB playing through a resonance speaker. An LED flat lamp and LED strip lights set the mood. The cabin draws 2,020 W.",
    ],
    heading: "Radiant Infrared Warmth for Two",
    mechanism:
      "Infrared heating panels and red light heating tubes emit radiant warmth that the body absorbs directly, creating a comfortable sweat at lower air temperatures than a traditional steam or rock sauna.",
    points: [
      "Radiant heat warms the body directly instead of only heating the air.",
      "Lower cabin temperatures keep sessions comfortable to breathe in.",
      "Full-spectrum red light heating tubes add warmth alongside the panels.",
      "Room for two people to share a session.",
    ],
    features: [
      { title: "Infrared Heating Panels", description: "Wall-mounted panels surround you with even, radiant warmth.", iconName: "Flame" },
      { title: "Red Light Heating Tubes", description: "Full-spectrum tubes add warmth alongside the panels.", iconName: "Zap" },
      { title: "Hemlock Inside & Out", description: "Natural hemlock interior and exterior.", iconName: "Layers" },
      { title: "Touch Control Panel", description: "Set temperature and timer; Bluetooth, FM and USB audio.", iconName: "Sliders" },
      { title: "LED Lamp & Strip Light", description: "An LED flat lamp and LED strip lighting.", iconName: "Sparkles" },
      { title: "Clear Tempered Glass", description: "A glass front that keeps the cabin feeling open.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Room for Two", description: "Share a session with a partner or client.", metric: "2 Persons" },
      { title: "Compact Footprint", description: "A two-person cabin in about 1.2 × 1.1 m.", metric: "118 × 109 cm" },
      { title: "Planned Power", description: "2,020 W, confirmed with you before delivery.", metric: "2,020 W" },
    ],
    specGroups: [
      {
        category: "Cabin",
        items: [
          { label: "Capacity", value: "2 persons" },
          { label: "Cabin Size", value: "1180 × 1090 × 1950 mm (W × D × H)" },
          { label: "Interior Wood", value: "Hemlock" },
          { label: "Exterior Wood", value: "Hemlock" },
          { label: "Front", value: "Clear tempered glass" },
        ],
      },
      {
        category: "Heating",
        items: [
          { label: "Heating", value: "Infrared heating panels and full-spectrum red light heating tubes" },
          { label: "Power", value: "2,020 W" },
        ],
      },
      {
        category: "Controls & Comfort",
        items: [
          { label: "Control", value: "Touch control panel" },
          { label: "Audio", value: "Bluetooth, FM and USB; resonance speaker" },
          { label: "Lighting", value: "LED flat lamp and LED strip light" },
        ],
      },
    ],
    included: ["Halo 2A infrared sauna cabin", "Touch control panel", "User manual", "Assembly and testing by our team"],
    environments: [
      { type: "Private Residences", description: "A sauna for two in a spare room, home gym or large bathroom." },
      { type: "Spas & Wellness Studios", description: "A couples cabin that fits a standard treatment room." },
      { type: "Hotels & Serviced Apartments", description: "A shared in-suite wellness amenity." },
    ],
    faqs: [
      {
        question: "How much space does a two-person infrared sauna need?",
        answer: "The Halo 2A measures 1180 × 1090 mm and 1950 mm tall. Leave a little clearance around it for ventilation and the door.",
      },
      {
        question: "How much power does the Halo 2A use?",
        answer: "It is rated at 2,020 W. GreenPulse Wellness confirms the power point with you before delivery.",
      },
      {
        question: "What does full spectrum mean in an infrared sauna?",
        answer: "A full-spectrum sauna combines different infrared heaters in one cabin. The Halo 2A pairs infrared heating panels with full-spectrum red light heating tubes.",
      },
      {
        question: "Halo 2, Halo 2A or Halo 2B: which two-person sauna should I choose?",
        answer: "All three seat two. The Halo 2A is all-hemlock with full-spectrum heating tubes and LED strip lighting; the Halo 2B has a black lacquer finish and a red light therapy lamp. Ask us and we will compare them for your room.",
      },
    ],
    keywords: ["2 person infrared sauna", "full spectrum infrared sauna India", "home infrared sauna for two", "hemlock infrared sauna", "couples sauna", "Halo 2A"],
    related: ["halo-2b-infrared-sauna-2-person-black", "halo-2-infrared-sauna-2-person-full-spectrum", "arctic-flex-foldable-cold-plunge"],
  }),

  /* ---------------------------------------------------------------- */
  /* Halo 2B — MSTAR 2-seater (price-sheet spec, black lacquer)        */
  /* ---------------------------------------------------------------- */
  "halo-2b-infrared-sauna-2-person-black": detail({
    id: "halo-2b-infrared-sauna-2-person-black",
    family: "sauna",
    subtitle: "2-Person Infrared Sauna with Red Light, Black Finish",
    tagline: "A two-person infrared sauna in black lacquered hemlock, with red light and a starlight ceiling.",
    overview: [
      "The Halo 2B is a two-person infrared sauna in Canadian hemlock with a black lacquer exterior. It measures 1200 × 1050 mm and stands 1900 mm tall.",
      "Warmth comes from far-infrared carbon heating panels and red light heating tubes, with a red light therapy lamp in the cabin, so one session combines radiant warmth with red light.",
      "Inside, a starlight ceiling, a reading light and dual speakers make the cabin a calm place to unwind. A smart controller handles temperature and timer and plays music over Bluetooth, FM, MP3 or USB.",
      "Practical touches include a negative ion generator, a wooden door handle, a towel rack, a magazine rack and a cup holder. The front is 8 mm clear tempered glass and the cabin draws 2,000 W on a 220 V supply.",
    ],
    heading: "Radiant Infrared Warmth plus Red Light",
    mechanism:
      "Far-infrared carbon panels and red light heating tubes emit radiant warmth that the body absorbs directly, creating a comfortable sweat at lower air temperatures than a traditional steam or rock sauna. A red light therapy lamp adds red light during the session.",
    points: [
      "Radiant heat warms the body directly instead of only heating the air.",
      "Lower cabin temperatures keep sessions comfortable to breathe in.",
      "Red light heating tubes add warmth at seat and leg level.",
      "A red light therapy lamp combines heat and light in one session.",
    ],
    features: [
      { title: "Carbon Heating Panels", description: "Far-infrared carbon panels for even, radiant warmth.", iconName: "Flame" },
      { title: "Red Light Tubes & Lamp", description: "Red light heating tubes plus a red light therapy lamp.", iconName: "Sparkles" },
      { title: "Black Lacquer Finish", description: "Canadian hemlock with a black lacquered exterior.", iconName: "Layers" },
      { title: "Starlight Ceiling", description: "A starlight ceiling and reading light set the mood.", iconName: "Eye" },
      { title: "Smart Controller", description: "Temperature, timer and Bluetooth, FM, MP3 and USB audio.", iconName: "Sliders" },
      { title: "Dual Speakers", description: "Built-in speakers for music during your session.", iconName: "Monitor" },
      { title: "Tempered Glass Front", description: "8 mm clear tempered glass.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Room for Two", description: "Share a session with a partner or client.", metric: "2 Persons" },
      { title: "Heat + Red Light", description: "Infrared warmth and red light in the same session.", metric: "2-in-1" },
      { title: "Statement Finish", description: "A black exterior that stands out in a modern space.", metric: "Black" },
    ],
    specGroups: [
      {
        category: "Cabin",
        items: [
          { label: "Capacity", value: "2 persons" },
          { label: "Cabin Size", value: "1200 × 1050 × 1900 mm (W × D × H)" },
          { label: "Wood", value: "Canadian hemlock with black lacquer finish" },
          { label: "Front", value: "8 mm clear tempered glass" },
        ],
      },
      {
        category: "Heating & Light",
        items: [
          { label: "Heating", value: "Far-infrared carbon panels and red light heating tubes" },
          { label: "Light Therapy", value: "Red light therapy lamp" },
          { label: "Power", value: "2,000 W" },
          { label: "Supply", value: "220 V" },
        ],
      },
      {
        category: "Controls & Comfort",
        items: [
          { label: "Control", value: "Smart controller (FM, MP3, USB, Bluetooth)" },
          { label: "Audio", value: "Dual speakers" },
          { label: "Lighting", value: "Reading light and starlight ceiling" },
          { label: "Extras", value: "Negative ion generator, towel rack, magazine rack, cup holder" },
        ],
      },
    ],
    included: ["Halo 2B infrared sauna cabin", "Smart controller", "User manual", "Assembly and testing by our team"],
    environments: [
      { type: "Private Residences", description: "A sauna for two in a spare room, home gym or large bathroom." },
      { type: "Spas & Wellness Studios", description: "A couples cabin with a premium black finish." },
      { type: "Hotels & Serviced Apartments", description: "A shared in-suite wellness amenity." },
    ],
    faqs: [
      {
        question: "How much space does the Halo 2B need?",
        answer: "The cabin measures 1200 × 1050 mm and 1900 mm tall. Leave a little clearance around it for ventilation and the door.",
      },
      {
        question: "How much power does the Halo 2B use?",
        answer: "It is rated at 2,000 W on a 220 V supply. GreenPulse Wellness confirms the power point with you before delivery.",
      },
      {
        question: "Does the Halo 2B have red light therapy?",
        answer: "Yes. Alongside the far-infrared carbon panels it has red light heating tubes and a red light therapy lamp.",
      },
      {
        question: "Halo 2, Halo 2A or Halo 2B: which two-person sauna should I choose?",
        answer: "All three seat two. The Halo 2B has a black lacquer finish, a red light therapy lamp and a starlight ceiling; the Halo 2A is all-hemlock with full-spectrum heating tubes. Ask us and we will compare them for your room.",
      },
    ],
    keywords: ["2 person infrared sauna", "black infrared sauna", "infrared sauna with red light therapy", "home sauna for two India", "couples infrared sauna", "Halo 2B"],
    related: ["halo-2a-infrared-sauna-2-person-full-spectrum", "halo-2-infrared-sauna-2-person-full-spectrum", "aurora-wrap-red-light-therapy-blanket"],
  }),

  /* ---------------------------------------------------------------- */
  /* Halo 4A — FRB-4T3                                                 */
  /* ---------------------------------------------------------------- */
  "halo-4a-infrared-sauna-4-person-black": detail({
    id: "halo-4a-infrared-sauna-4-person-black",
    family: "sauna",
    subtitle: "4-Person Infrared Sauna with Red Light Therapy Panel, Black Finish",
    tagline: "Our largest infrared sauna: room for four, with a red light panel and a Wi-Fi touch screen.",
    overview: [
      "The Halo 4A is a four-person infrared sauna cabin measuring 1800 × 1200 mm and 2000 mm tall, with a curved glass front and a black-painted hemlock exterior that makes it a centrepiece in a spa, gym or large home.",
      "Inside, the cabin is lined in natural hemlock. Infrared heating panels surround the bench and a red light therapy panel is built into the back wall, so a group can share radiant warmth and red light in one session.",
      "A touch-screen control panel sets the temperature and timer and connects over Bluetooth and Wi-Fi, with a stereo speaker for music. LED strip lighting gives the cabin a soft glow. The cabin draws 3,655 W.",
    ],
    heading: "Radiant Infrared Warmth plus Red Light, for a Group",
    mechanism:
      "Infrared heating panels emit radiant warmth that the body absorbs directly, creating a comfortable sweat at lower air temperatures than a traditional steam or rock sauna. A red light therapy panel adds red light during the session.",
    points: [
      "Radiant heat warms the body directly instead of only heating the air.",
      "Lower cabin temperatures keep sessions comfortable to breathe in.",
      "Dedicated red light therapy panel combines heat and light in one session.",
      "Room for four people at once.",
    ],
    features: [
      { title: "Infrared Heating Panels", description: "Panels around the bench for even, radiant warmth.", iconName: "Flame" },
      { title: "Red Light Therapy Panel", description: "A dedicated red light panel built into the back wall.", iconName: "Sparkles" },
      { title: "Black Exterior", description: "Hemlock painted black outside, natural hemlock inside.", iconName: "Layers" },
      { title: "Touch-Screen Control", description: "Temperature and timer, with Bluetooth and Wi-Fi.", iconName: "Smartphone" },
      { title: "Stereo Speaker & LED Strip", description: "Built-in sound and soft LED strip lighting.", iconName: "Monitor" },
      { title: "Clear Tempered Glass", description: "A curved glass front that opens up the cabin.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Room for Four", description: "Share sessions with a group, family or team.", metric: "4 Persons" },
      { title: "Heat + Red Light", description: "Infrared warmth and red light in the same session.", metric: "2-in-1" },
      { title: "Statement Piece", description: "A black, curved-glass cabin for premium spaces.", metric: "180 × 120 cm" },
    ],
    specGroups: [
      {
        category: "Cabin",
        items: [
          { label: "Capacity", value: "4 persons" },
          { label: "Cabin Size", value: "1800 × 1200 × 2000 mm (W × D × H)" },
          { label: "Interior Wood", value: "Hemlock" },
          { label: "Exterior Wood", value: "Hemlock, painted black" },
          { label: "Front", value: "Clear tempered glass" },
        ],
      },
      {
        category: "Heating & Light",
        items: [
          { label: "Heating", value: "Infrared heating panels" },
          { label: "Light Therapy", value: "Red light therapy panel" },
          { label: "Power", value: "3,655 W" },
        ],
      },
      {
        category: "Controls & Comfort",
        items: [
          { label: "Control", value: "Touch-screen control panel with Bluetooth and Wi-Fi" },
          { label: "Audio", value: "Stereo speaker" },
          { label: "Lighting", value: "LED strip light" },
        ],
      },
    ],
    included: ["Halo 4A infrared sauna cabin", "Touch-screen control panel", "Red light therapy panel", "User manual", "Assembly and testing by our team"],
    environments: [
      { type: "Spas & Wellness Centres", description: "A group cabin for couples, families or small groups." },
      { type: "Gyms & Sports Teams", description: "A shared recovery sauna next to a cold plunge." },
      { type: "Large Private Residences", description: "A family sauna for a home gym or wellness room." },
    ],
    faqs: [
      {
        question: "How much space does a four-person infrared sauna need?",
        answer: "The Halo 4A measures 1800 × 1200 mm and 2000 mm tall. Leave clearance around it for ventilation and the door; we check the room with you before delivery.",
      },
      {
        question: "How much power does the Halo 4A use?",
        answer: "It is rated at 3,655 W, so it usually needs a dedicated power point. GreenPulse Wellness confirms the supply with you before delivery.",
      },
      {
        question: "Does the Halo 4A have red light therapy?",
        answer: "Yes. Alongside the infrared heating panels it has a dedicated red light therapy panel.",
      },
      {
        question: "Can I control the Halo 4A from my phone?",
        answer: "The touch-screen control panel connects over Bluetooth and Wi-Fi for music and settings.",
      },
    ],
    keywords: ["4 person infrared sauna", "large infrared sauna", "black infrared sauna", "commercial infrared sauna India", "infrared sauna with red light therapy", "Halo 4A"],
    related: ["halo-3-infrared-sauna-3-person-full-spectrum", "arctic-octa-cold-plunge"],
  }),

  /* ---------------------------------------------------------------- */
  /* Arctic plunges — New Ice Bath Product Catalog (Ambohr)            */
  /* ---------------------------------------------------------------- */
  "arctic-flex-foldable-cold-plunge": detail({
    id: "arctic-flex-foldable-cold-plunge",
    family: "plunge",
    // AirCore S, New Ice Bath Product Catalog (Ambohr) p.28, Nov 2026. Sold as a tub; a chiller is paired separately.
    subtitle: "Inflatable Single-Person Ice Bath Tub",
    tagline: "A lightweight inflatable ice bath for one that packs away in its bag.",
    overview: [
      "The Arctic Flex is a single-person inflatable ice bath tub with a slanted side that supports your back as you sit, and a length and height shaped to fit most bodies. It holds 561 litres and measures 1654 × 850 × 730 mm.",
      "The walls are drop-stitch PVC with a wire-drawing filling, 8 cm thick once inflated, which keeps the tub light yet sturdy. The double-layer, reinforced surface is scratch-resistant, waterproof and easy to clean, so it works indoors or outdoors.",
      "It comes with a cover, a hand pump, a repair kit and a carry bag, in black or grey. Add a matching chiller if you want the water held at a set temperature; ask us and we will pair one with your tub.",
    ],
    heading: "Cold-Water Immersion",
    mechanism: "You sit in cold water up to your chest. Fill the tub with cold water and ice, or pair it with a chiller that cools and holds the water at a set temperature.",
    points: ["Slanted side for a supported, seated plunge.", "8 cm inflatable drop-stitch walls.", "Can be paired with a chiller."],
    features: [
      { title: "Inflatable & Portable", description: "Light enough to move; deflates into its carry bag.", iconName: "Move" },
      { title: "Supportive Slanted Side", description: "Shaped for a comfortable seated plunge.", iconName: "Maximize" },
      { title: "8 cm Drop-Stitch Walls", description: "Reinforced, scratch-resistant, waterproof PVC.", iconName: "ShieldCheck" },
      { title: "Indoor or Outdoor", description: "Suits a home gym, terrace or studio.", iconName: "Wind" },
    ],
    benefits: [
      { title: "Room for One", description: "A full seated plunge for one person.", metric: "561 L" },
      { title: "Easy to Move", description: "Inflate it where you need it.", metric: "Inflatable" },
    ],
    specGroups: [
      {
        category: "Key Details",
        items: [
          { label: "Type", value: "Inflatable angled ice bath tub" },
          { label: "Capacity", value: "1 person, 561 L (148 gal)" },
          { label: "Size", value: "1654 × 850 × 730 mm" },
          { label: "Material", value: "Drop-stitch PVC with wire-drawing filling, 8 cm inflated wall" },
          { label: "Colours", value: "Black, grey" },
          { label: "Use", value: "Indoor and outdoor" },
          { label: "Chiller", value: "Not included; can be paired with a matching chiller" },
        ],
      },
    ],
    included: ["Arctic Flex inflatable tub", "Cover", "Hand pump", "Repair kit", "Carry bag"],
    faqs: [
      { question: "Does the Arctic Flex come with a chiller?", answer: "The tub is sold on its own. You can fill it with cold water and ice, or ask us to pair it with a matching chiller that holds the water at a set temperature." },
      { question: "How big is the Arctic Flex?", answer: "1654 × 850 × 730 mm, holding 561 litres. It is a single-person tub." },
      { question: "Can the Arctic Flex be packed away?", answer: "Yes. It is inflatable, so once drained and deflated it packs into its carry bag." },
      { question: "Can a cold plunge be installed at home in India?", answer: "Yes. The Arctic Flex is sized for homes. You need a way to fill it and a place to drain it, which we plan with you before delivery." },
      { question: "Can I use a cold plunge after a sauna?", answer: "Many people alternate sauna and cold plunge, known as contrast therapy. Follow the advice of your wellness professional on timing and temperature." },
    ],
    keywords: ["inflatable ice bath", "portable cold plunge", "cold plunge for home", "single person ice bath", "cold plunge India", "Arctic Flex"],
    related: ["arctic-octa-cold-plunge", "arctic-ring-round-cold-plunge", "arctic-steel-stainless-steel-cold-plunge-tub"],
  }),

  "arctic-octa-cold-plunge": detail({
    id: "arctic-octa-cold-plunge",
    family: "plunge",
    // AirCore D, New Ice Bath Product Catalog (Ambohr) p.29, Nov 2026. Sold as a tub; a chiller is paired separately.
    subtitle: "Inflatable Octagonal Group Ice Bath for 4 to 8 People",
    tagline: "An extra-large ice bath built for sharing, that packs away between events.",
    overview: [
      "The Arctic Octa is an extra-large octagonal inflatable ice bath that holds 4 to 8 people. It measures 2000 × 2000 × 740 mm and holds 1837 litres, making it a centrepiece for outdoor ice-bath sessions, team recovery and events.",
      "It is made from durable inflatable PVC, is easy to set up, and comes with a cover, a hand pump, a repair kit and a carry bag, in black or grey, with a 1-year warranty.",
      "Fill it with cold water and ice, or ask us to pair it with a chiller sized for the volume.",
    ],
    heading: "Shared Cold-Water Immersion",
    mechanism: "A group sits in cold water together. Fill the tub with cold water and ice, or pair it with a chiller that cools and holds the water at a set temperature.",
    points: ["Holds 4 to 8 people.", "Inflatable PVC, easy to set up and pack away.", "Can be paired with a chiller."],
    features: [
      { title: "4 to 8 People", description: "Space for a team to plunge together.", iconName: "Users" },
      { title: "Inflatable", description: "Easy to set up and pack away between events.", iconName: "Move" },
      { title: "Octagonal Shape", description: "An eight-sided tub that stands out.", iconName: "Layers" },
      { title: "1-Year Warranty", description: "Covered by the supplier for a year.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Shared Sessions", description: "A group can plunge at the same time.", metric: "4–8 People" },
      { title: "Large Volume", description: "Holds 1837 litres.", metric: "1837 L" },
    ],
    specGroups: [
      {
        category: "Key Details",
        items: [
          { label: "Type", value: "Inflatable octagonal ice bath tub" },
          { label: "Capacity", value: "4–8 people, 1837 L (485 gal)" },
          { label: "Size", value: "2000 × 2000 × 740 mm" },
          { label: "Material", value: "Inflatable PVC" },
          { label: "Colours", value: "Black, grey" },
          { label: "Warranty", value: "1 year" },
          { label: "Chiller", value: "Not included; can be paired with a chiller" },
        ],
      },
    ],
    included: ["Arctic Octa inflatable tub", "Cover", "Hand pump", "Repair kit", "Carry bag"],
    faqs: [
      { question: "How many people can use the Arctic Octa at once?", answer: "4 to 8 people. It measures 2000 × 2000 mm and holds 1837 litres." },
      { question: "Does the Arctic Octa come with a chiller?", answer: "The tub is sold on its own. Fill it with cold water and ice, or ask us to pair it with a chiller sized for the volume." },
      { question: "Is the Arctic Octa suitable for a gym or event?", answer: "Yes. It is built for group sessions, team recovery and outdoor ice-bath events, and packs away afterwards." },
      { question: "Does a cold plunge need a drain?", answer: "You need a way to fill and drain the tub. GreenPulse Wellness plans the water and drainage with you before setup." },
    ],
    keywords: ["group ice bath", "inflatable ice bath", "octagonal cold plunge", "ice bath for events", "team cold plunge India", "Arctic Octa"],
    related: ["arctic-flex-foldable-cold-plunge", "cold-plunge-tub-new-ice-bath", "arctic-barrel-cold-plunge-drum"],
  }),

  "arctic-steel-stainless-steel-cold-plunge-tub": detail({
    id: "arctic-steel-stainless-steel-cold-plunge-tub",
    family: "plunge",
    // ArmorSteel O, New Ice Bath Product Catalog (Ambohr) p.33, Nov 2026. Sold as a tub; a chiller is paired separately.
    subtitle: "Stainless Steel Oval Cold Plunge Tub",
    tagline: "A premium stainless steel plunge that can be made to fit your space.",
    overview: [
      "The Arctic Steel is an oval stainless steel cold plunge tub that measures 1500 × 770 × 610 mm and holds 450 litres, with room to lie back for a full-body plunge. The size can be customised.",
      "Stainless steel gives a clean, premium finish and smooth, easy-to-wipe surfaces, which makes the Arctic Steel a natural fit for luxury spas, hotel wellness floors, premium gyms and high-end homes.",
      "Pair it with a chiller to hold the water at a set temperature; ask us and we will match one to your tub.",
    ],
    heading: "Cold-Water Immersion",
    mechanism: "You lie back in cold water. Fill the tub with cold water and ice, or pair it with a chiller that cools and holds the water at a set temperature.",
    points: ["Oval stainless steel tub, 450 litres.", "Smooth surfaces that are easy to clean.", "Can be paired with a chiller."],
    features: [
      { title: "Stainless Steel Tub", description: "A durable, premium oval tub.", iconName: "ShieldCheck" },
      { title: "Custom Sizes", description: "The size can be made to fit your space.", iconName: "Maximize" },
      { title: "Easy-Clean Surfaces", description: "Smooth steel wipes clean between guests.", iconName: "Sparkles" },
    ],
    benefits: [
      { title: "Premium Finish", description: "Stainless steel suits high-end spas and homes.", metric: "Stainless Steel" },
      { title: "Full-Body Plunge", description: "Room to lie back.", metric: "450 L" },
    ],
    specGroups: [
      {
        category: "Key Details",
        items: [
          { label: "Type", value: "Oval stainless steel cold plunge tub" },
          { label: "Size", value: "1500 × 770 × 610 mm (customisable)" },
          { label: "Capacity", value: "450 L (119 gal)" },
          { label: "Chiller", value: "Not included; can be paired with a chiller" },
        ],
      },
    ],
    included: ["Arctic Steel stainless steel tub"],
    faqs: [
      { question: "Why choose a stainless steel cold plunge?", answer: "Stainless steel is durable, has a premium look and its smooth surface is easy to keep clean, which suits spas, hotels and busy gyms." },
      { question: "Does the Arctic Steel come with a chiller?", answer: "The tub is sold on its own. Ask us and we will pair it with a chiller that holds the water at a set temperature." },
      { question: "Can the size be changed?", answer: "Yes. The standard tub is 1500 × 770 × 610 mm, and the size can be customised." },
    ],
    keywords: ["stainless steel cold plunge", "stainless steel ice bath tub", "luxury cold plunge India", "oval cold plunge tub", "Arctic Steel"],
    related: ["arctic-barrel-steel-cold-plunge-drum", "cold-plunge-tub-new-ice-bath", "arctic-flex-foldable-cold-plunge"],
  }),

  "arctic-barrel-cold-plunge-drum": detail({
    id: "arctic-barrel-cold-plunge-drum",
    family: "plunge",
    // ArmorSteel ACR, New Ice Bath Product Catalog (Ambohr) p.6 and p.31, plus the supplier drawing, Nov 2026.
    subtitle: "Red Pine Wood Cold Plunge Drum with Built-in Chiller",
    tagline: "A deep, upright wooden plunge with its own 1 HP chiller under the steps.",
    overview: [
      "The Arctic Barrel is an upright red pine wood cold plunge drum with a stainless steel tub, stainless steel steps and handrails, and an independent 1 HP chiller built into the step unit.",
      "The drum is 90 cm across and 110 cm tall, with an inside 80 cm across and 95 cm deep. The whole unit measures 170 × 90 × 128 cm and weighs 125 kg.",
      "The chiller has 3 kW of cooling capacity and cools 300 litres from 20 °C to 3 °C in about 3.5 hours (at 25 °C room temperature). A 120 W pump, a 40-mesh filter and ozone sterilisation keep the water moving and clean. It runs at about 50 dB, is rated IPX5 and can be used outdoors, and the design pairs well with a sauna room.",
    ],
    heading: "Chilled, Filtered Cold Water",
    mechanism: "The built-in chiller cools and circulates the water through the filter and ozone steriliser, keeping it at a steady set temperature between sessions.",
    points: ["Upright drum, 95 cm deep inside.", "1 HP chiller, 3 kW cooling capacity.", "Filtration and ozone sterilisation."],
    features: [
      { title: "Red Pine Wood Drum", description: "Warm timber cladding over a stainless steel tub.", iconName: "Trees" },
      { title: "Built-in 1 HP Chiller", description: "Sits under the steps, with a temperature display.", iconName: "Snowflake" },
      { title: "Ozone Sterilisation", description: "Plus a 40-mesh filter and 120 W pump.", iconName: "Sparkles" },
      { title: "Outdoor Ready", description: "IPX5 rated and anti-UV.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Statement Piece", description: "A striking centrepiece for spas and outdoor areas.", metric: "Red Pine" },
      { title: "Cools Fast", description: "300 L from 20 °C to 3 °C in about 3.5 hours.", metric: "3 kW" },
    ],
    specGroups: [
      {
        category: "Tub",
        items: [
          { label: "Finish", value: "Red pine wood drum, stainless steel tub, steps and handrails" },
          { label: "Drum (outside)", value: "Ø 90 cm × 110 cm high" },
          { label: "Drum (inside)", value: "Ø 80 cm × 95 cm deep" },
          { label: "Overall Size (L × W × H)", value: "170 × 90 × 128 cm" },
          { label: "Weight", value: "125 kg" },
        ],
      },
      {
        category: "Chiller",
        items: [
          { label: "Horsepower", value: "1 HP" },
          { label: "Power", value: "1.13 kW" },
          { label: "Cooling Capacity", value: "3 kW" },
          { label: "Water Temperature", value: "Down to 0 °C (no heater)" },
          { label: "Cooling Time", value: "About 3.5 hours (300 L, 20 °C to 3 °C, 25 °C room)" },
          { label: "Water Pump", value: "120 W" },
          { label: "Filter / Sterilisation", value: "40 mesh / ozone" },
          { label: "Noise", value: "50 dB" },
          { label: "Waterproof Rating", value: "IPX5" },
          { label: "Operating Ambient", value: "Down to −10 °C" },
        ],
      },
    ],
    included: ["Arctic Barrel wood drum", "Steps and handrails with built-in chiller", "User manual"],
    faqs: [
      { question: "How big is the Arctic Barrel?", answer: "The drum is 90 cm across and 110 cm tall, 95 cm deep inside. The whole unit with its steps measures 170 × 90 × 128 cm." },
      { question: "How cold does the Arctic Barrel get?", answer: "The 1 HP chiller cools the water down to as low as 0 °C, and takes about 3.5 hours to bring 300 litres from 20 °C to 3 °C." },
      { question: "Can it be placed outdoors?", answer: "Yes. It is rated IPX5 and anti-UV. Tell us the location and we will plan shade, power, water and drainage." },
      { question: "Does the Arctic Barrel need ice?", answer: "No. Its chiller cools the water and holds it at your chosen temperature." },
    ],
    keywords: ["barrel cold plunge", "wooden ice bath barrel", "wooden cold plunge", "cold plunge with chiller", "outdoor cold plunge India", "resort ice bath", "Arctic Barrel"],
    related: ["arctic-barrel-steel-cold-plunge-drum", "arctic-octa-cold-plunge", "cold-plunge-tub-new-ice-bath"],
  }),

  "arctic-barrel-steel-cold-plunge-drum": detail({
    id: "arctic-barrel-steel-cold-plunge-drum",
    family: "plunge",
    // ArmorSteel All-in C, New Ice Bath Product Catalog (Ambohr) p.6 and p.32, Nov 2026 (matches the site photo).
    subtitle: "All-in-One Stainless Steel Cold Plunge with Chiller and Heater",
    tagline: "A stainless steel plunge with its 1 HP chiller, 1 kW heater and handrails built into one unit.",
    overview: [
      "The Arctic Barrel Steel is an integrated stainless steel ice bath machine: the tub, a 1 HP chiller, a 1 kW heater, filtration and tall handrails are built into one unit. Stainless steel throughout means it will not rust, so it suits pool decks, spas, gyms and outdoor terraces.",
      "It measures 113 × 78 × 183 cm (including the handrails) and weighs 76 kg. The water can be set from 0 °C to 40 °C, and the chiller's 3 kW cooling capacity brings 300 litres from 20 °C to 3 °C in about 3.5 hours (at 25 °C room temperature).",
      "A 120 W pump, two-stage filtration (20 micron + 40 mesh) and ozone sterilisation keep the water clean. It runs at about 50 dB on a safe 24 V DC pump, is rated IPX4 and anti-UV for outdoor use, and the appearance can be customised.",
    ],
    heading: "Chilled or Warmed, Filtered Water",
    mechanism: "The built-in chiller and heater hold the water at the temperature you set, from 0 °C to 40 °C, while the pump circulates it through two filters and an ozone steriliser.",
    points: ["Chiller and heater in one unit, 0–40 °C.", "Two-stage filtration and ozone.", "Stainless steel that will not rust."],
    features: [
      { title: "All-in-One Unit", description: "Tub, chiller, heater and handrails built together.", iconName: "Layers" },
      { title: "Cold or Warm", description: "Set the water anywhere from 0 °C to 40 °C.", iconName: "Snowflake" },
      { title: "Clean Water", description: "20-micron + 40-mesh filters and ozone sterilisation.", iconName: "Sparkles" },
      { title: "Stainless Steel", description: "Never rusts; IPX4 and anti-UV for outdoor use.", iconName: "ShieldCheck" },
    ],
    benefits: [
      { title: "Plug-In Simplicity", description: "Everything in one unit, no separate chiller to place.", metric: "All-in-One" },
      { title: "Cools Fast", description: "300 L from 20 °C to 3 °C in about 3.5 hours.", metric: "3 kW" },
    ],
    specGroups: [
      {
        category: "Unit",
        items: [
          { label: "Type", value: "Integrated stainless steel ice bath machine" },
          { label: "Size (L × W × H)", value: "113 × 78 × 183 cm (including handrails)" },
          { label: "Weight", value: "76 kg" },
          { label: "Colour", value: "Silver" },
          { label: "Waterproof Rating", value: "IPX4" },
        ],
      },
      {
        category: "Chiller & Water",
        items: [
          { label: "Horsepower", value: "1 HP" },
          { label: "Power", value: "1.19 kW" },
          { label: "Cooling Capacity", value: "3 kW" },
          { label: "Heater", value: "1 kW" },
          { label: "Water Temperature", value: "0–40 °C" },
          { label: "Cooling Time", value: "About 3.5 hours (300 L, 20 °C to 3 °C, 25 °C room)" },
          { label: "Water Pump", value: "120 W, 24 V DC" },
          { label: "Filters / Sterilisation", value: "20 micron + 40 mesh / ozone" },
          { label: "Noise", value: "50 dB" },
          { label: "Operating Ambient", value: "Down to −10 °C" },
        ],
      },
    ],
    included: ["Arctic Barrel Steel all-in-one unit with chiller, heater and handrails", "User manual"],
    faqs: [
      { question: "Does the Arctic Barrel Steel need ice?", answer: "No. Its built-in chiller cools the water and holds it at the temperature you set, down to 0 °C." },
      { question: "Can it warm the water too?", answer: "Yes. A 1 kW heater lets you set the water anywhere from 0 °C to 40 °C." },
      { question: "How big is it?", answer: "113 × 78 cm of floor space and 183 cm tall including the handrails. It weighs 76 kg." },
      { question: "Can it go beside a pool or outdoors?", answer: "Yes. It is stainless steel, IPX4 rated and anti-UV. Tell us the location and we will plan power, water and drainage." },
    ],
    keywords: ["stainless steel cold plunge", "all in one ice bath", "cold plunge with chiller and heater", "pool deck cold plunge", "gym cold plunge India", "Arctic Barrel Steel"],
    related: ["arctic-barrel-cold-plunge-drum", "arctic-steel-stainless-steel-cold-plunge-tub", "cold-plunge-tub-new-ice-bath"],
  }),

  /* ---------------------------------------------------------------- */
  /* Arctic Ring 1A — SCIONTECH spec sheet, Nov 2026                   */
  /* ---------------------------------------------------------------- */
  "arctic-ring-1a-round-cold-plunge": detail({
    id: "arctic-ring-1a-round-cold-plunge",
    family: "plunge",
    subtitle: "Round Single-Person Cold Plunge with Separate 1 HP Chiller",
    tagline: "A round single-person plunge in wood-look or black, with a 1 HP chiller you control from a screen or your phone.",
    overview: [
      "The Arctic Ring 1A is a round, single-person cold plunge for homes, gyms, spas and recovery studios. The tub measures 86 cm across and 100 cm high on the outside, with an inner diameter of 80 cm and a depth of 95 cm, so you can settle in deep.",
      "Cooling comes from a separate 1 HP chiller unit that sits beside the tub and connects with the 1.5 m hoses supplied. It brings the water down to 5 °C (41 °F), and takes about 3.5 hours to cool 200 litres from 20 °C to 5 °C in a 25 °C room. Set and watch the temperature on the chiller's screen, or from the Wi-Fi app.",
      "Water passes through a one-stage filter (7 × 2.7 inch, 20 micron) driven by a 60 W pump, and the chiller runs at about 60 dB. It is suitable for indoor or outdoor use, and is shown in two finishes: wood-look panels with a steel rim, or all black.",
    ],
    heading: "Chilled, Filtered Water Immersion",
    mechanism:
      "The separate chiller cools the water and circulates it through the tub and its filter, holding the temperature you set between sessions.",
    points: [
      "1 HP chiller (3 kW cooling capacity) cools the water to 5 °C (41 °F).",
      "Screen control, plus a Wi-Fi app, to set and monitor the temperature.",
      "Filter and circulation pump keep the water moving and clean.",
      "The chiller sits beside the tub, which keeps the tub itself simple and easy to clean.",
    ],
    features: [
      { title: "1 HP Chiller", description: "A separate chiller unit with 3 kW of cooling capacity, down to 5 °C.", iconName: "Snowflake" },
      { title: "Screen + Wi-Fi App Control", description: "Set the temperature on the chiller's screen or from your phone.", iconName: "Sliders" },
      { title: "Filtered Circulation", description: "A 20 micron filter and 60 W pump; the filter is changed every 2 weeks.", iconName: "Sparkles" },
      { title: "Wood-Look or Black", description: "Two finishes to match a home, spa or gym interior.", iconName: "Layers" },
      { title: "Indoor or Outdoor", description: "Suitable for installing indoors or outdoors.", iconName: "Wind" },
    ],
    benefits: [
      { title: "Deep Single Plunge", description: "A 95 cm inner depth lets one person immerse comfortably.", metric: "95 cm deep" },
      { title: "Cools to 5 °C", description: "Holds the water at the temperature you set.", metric: "5 °C" },
      { title: "Control From Your Phone", description: "Screen on the unit, plus a Wi-Fi app.", metric: "Wi-Fi App" },
    ],
    specGroups: [
      {
        category: "Chiller",
        items: [
          { label: "Horsepower", value: "1 HP" },
          { label: "Cooling Capacity", value: "3 kW (1 HP)" },
          { label: "Power", value: "1.19 kW" },
          { label: "Lowest Water Temperature", value: "5 °C (41 °F)" },
          { label: "Cooling Time", value: "About 3.5 hours (200 L, 20 °C to 5 °C, 25 °C room)" },
          { label: "Water Pump", value: "60 W" },
          { label: "Noise", value: "60 dB" },
          { label: "Refrigerant", value: "R32" },
          { label: "Control", value: "Screen, plus Wi-Fi app" },
        ],
      },
      {
        category: "Tub & Filtration",
        items: [
          { label: "Capacity", value: "1 person" },
          { label: "External Size", value: "Ø 86 cm × 100 cm high" },
          { label: "Internal Size", value: "Ø 80 cm × 95 cm deep" },
          { label: "Filtration", value: "One-stage, 7 × 2.7 inch, 20 micron" },
          { label: "Filter Replacement", value: "Every 2 weeks" },
          { label: "Hoses", value: "1.5 m, included" },
          { label: "Installation", value: "Indoor or outdoor" },
          { label: "Storage", value: "Drain the unit if the temperature falls to 0 °C or below" },
          { label: "Warranty", value: "1 year" },
        ],
      },
    ],
    included: ["Arctic Ring 1A round tub", "Separate 1 HP chiller unit", "Filter and circulation pump", "1.5 m hoses"],
    faqs: [
      { question: "How cold does the Arctic Ring 1A get?", answer: "The 1 HP chiller cools the water down to 5 °C (41 °F), and takes about 3.5 hours to bring 200 litres from 20 °C to 5 °C in a 25 °C room." },
      { question: "How big is the Arctic Ring 1A?", answer: "The tub is 86 cm across and 100 cm high on the outside, and 80 cm across and 95 cm deep inside. The chiller is a separate unit that stands beside it." },
      { question: "Can I control it from my phone?", answer: "Yes. The chiller has a screen on the unit and also works with a Wi-Fi app." },
      { question: "Arctic Ring or Arctic Ring 1A: which should I choose?", answer: "Both are round single-person plunges. The Arctic Ring has the chiller built in and is 75 cm high; the Arctic Ring 1A is deeper at 95 cm inside, uses a separate 1 HP chiller with Wi-Fi app control, and comes in wood-look or black." },
      PLUNGE_CARE_FAQS[0], PLUNGE_CARE_FAQS[2],
    ],
    keywords: ["round cold plunge", "single person ice bath", "cold plunge with chiller", "Wi-Fi cold plunge", "wooden ice bath", "home ice bath India", "Arctic Ring 1A"],
    related: ["arctic-ring-round-cold-plunge", "arctic-barrel-cold-plunge-drum", "cold-plunge-tub-new-ice-bath"],
  }),

  /* ---------------------------------------------------------------- */
  /* Arctic Cube — GUO nitrogen cryotherapy chamber                    */
  /* ---------------------------------------------------------------- */
  "arctic-cube-cryotherapy-chamber": detail({
    id: "arctic-cube-cryotherapy-chamber",
    family: "cryo",
    subtitle: "Nitrogen Whole-Body Cryotherapy Chamber",
    tagline: "A signature cold-therapy service for your members and guests.",
    overview: [
      "The Arctic Cube is a whole-body cryotherapy chamber for wellness centres, longevity clinics and sports facilities that want to offer short, very cold sessions as a signature service.",
      "It turns liquid nitrogen into a cold gas-and-air mixture that is circulated around the guest inside the chamber, reaching operating temperatures of −110 °C to −150 °C.",
      "The chamber stands on a compact 1450 × 780 mm footprint at 1950 mm tall, and runs on 110 V or 220 V. A trained operator runs every session, with operator, humidity and oxygen monitoring built into the system.",
      "It needs a ventilated room and a liquid nitrogen supply. GreenPulse Wellness reviews the site, power and nitrogen supply with you before installation.",
    ],
    heading: "Nitrogen-Cooled Cold Air",
    mechanism:
      "Liquid nitrogen is processed into a cold gas-and-air mixture, which is pushed into the guest chamber and circulated around the body for a short, operator-controlled session.",
    points: [
      "Operating temperature of −110 °C to −150 °C.",
      "Liquid nitrogen is turned into a cold gas-and-air mixture around the guest.",
      "Operator, humidity and oxygen monitoring.",
      "A dry cold experience with no water immersion.",
    ],
    features: [
      { title: "−110 °C to −150 °C", description: "Very cold, dry air for short sessions.", iconName: "ThermometerSnowflake" },
      { title: "Liquid Nitrogen System", description: "Nitrogen-vapour cooling circulated around the guest.", iconName: "Snowflake" },
      { title: "Built-In Monitoring", description: "Operator, humidity and oxygen monitoring.", iconName: "ShieldCheck" },
      { title: "Touchscreen Control", description: "Operator touchscreen on the front of the chamber.", iconName: "Monitor" },
      { title: "Compact Footprint", description: "1450 × 780 mm floor area.", iconName: "Maximize" },
      { title: "Drying Cycle", description: "A drying programme between operating days.", iconName: "Wind" },
    ],
    benefits: [
      { title: "Signature Service", description: "A standout offer for longevity and performance centres.", metric: "Premium" },
      { title: "Dry Cold", description: "Cold therapy without getting wet.", metric: "No Immersion" },
      { title: "Low Running Power", description: "About 0.5 kWh per hour of operation.", metric: "0.5 kWh/h" },
    ],
    specGroups: [
      {
        category: "Cooling",
        items: [
          { label: "Type", value: "Nitrogen whole-body cryotherapy chamber" },
          { label: "Coolant", value: "Liquid nitrogen (nitrogen vapour)" },
          { label: "Operating Temperature", value: "−110 °C to −150 °C" },
          { label: "Liquid Nitrogen Consumption", value: "3 to 7 litres (supplier figure)" },
        ],
      },
      {
        category: "Power",
        items: [
          { label: "Electrical Supply", value: "110 V or 220 V" },
          { label: "Operation", value: "About 0.5 kWh per hour" },
          { label: "Drying Cycle", value: "About 3.4 kWh per hour of drying" },
          { label: "Typical 8-Hour Day", value: "About 6.9 kWh" },
        ],
      },
      {
        category: "Size & Site",
        items: [
          { label: "Footprint", value: "1450 × 780 × 1950 mm" },
          { label: "Site Needs", value: "Ventilated room and liquid nitrogen supply" },
          { label: "Monitoring", value: "Operator, humidity and oxygen" },
          { label: "Operation", value: "Trained operator required" },
        ],
      },
    ],
    included: ["Arctic Cube cryotherapy chamber", "Operator touchscreen controls", "User and safety manual"],
    faqs: [
      {
        question: "How cold does the Arctic Cube cryotherapy chamber get?",
        answer: "It operates between −110 °C and −150 °C.",
      },
      {
        question: "Does the Arctic Cube use liquid nitrogen?",
        answer: "Yes. It turns liquid nitrogen into a cold gas-and-air mixture that circulates around the guest. The supplier lists consumption at 3 to 7 litres; we confirm the figure for your usage in the quote.",
      },
      {
        question: "How much space does a cryotherapy chamber need?",
        answer: "The Arctic Cube has a 1450 × 780 mm footprint and is 1950 mm tall. Allow extra room for the operator, access and ventilation.",
      },
      {
        question: "How much electricity does the Arctic Cube use?",
        answer: "About 0.5 kWh per hour of operation and about 6.9 kWh over a typical 8-hour day, on a 110 V or 220 V supply.",
      },
      {
        question: "Who can operate a cryotherapy chamber?",
        answer: "Only a trained operator. The chamber includes operator, humidity and oxygen monitoring, and GreenPulse Wellness provides operator training at handover.",
      },
      {
        question: "What is the difference between cryotherapy and a cold plunge?",
        answer: "Cryotherapy surrounds you with very cold, dry air for a few minutes; a cold plunge is immersion in chilled water. Many centres offer both.",
      },
    ],
    keywords: [
      "cryotherapy chamber India",
      "whole body cryotherapy machine",
      "nitrogen cryotherapy chamber",
      "cryo chamber for gym",
      "cryotherapy for wellness centre",
      "Arctic Cube",
    ],
    related: ["halo-3-infrared-sauna-3-person-full-spectrum", "cold-plunge-tub-new-ice-bath", "arctic-steel-stainless-steel-cold-plunge-tub"],
  }),

  "arctic-pod-mini-cryotherapy-chamber": detail({
    id: "arctic-pod-mini-cryotherapy-chamber",
    family: "cryo",
    subtitle: "Compact Single-Person Cryotherapy Chamber",
    tagline: "Cryotherapy for centres where floor space is tight.",
    overview: [
      "The Arctic Pod is a compact single-person cryotherapy chamber for centres that want to offer cryotherapy without giving up a large room.",
      "Each session surrounds the guest with very cold, dry air for a few minutes, controlled and monitored by a trained operator.",
      "It needs a ventilated room and the specified power supply. GreenPulse Wellness reviews the site with you before installation.",
    ],
    heading: "Short Exposure to Very Cold Air",
    mechanism: "The chamber surrounds the guest's body with very cold, dry air for a short session controlled by the operator.",
    points: ["Short sessions controlled by a trained operator.", "A small footprint for compact treatment rooms.", "A cold-therapy experience without water immersion."],
    features: [
      { title: "Compact Footprint", description: "Fits smaller treatment rooms.", iconName: "Maximize" },
      { title: "Operator Control", description: "Sessions are set and monitored by trained staff.", iconName: "Sliders" },
      { title: "Dry Cold", description: "No water, no getting wet.", iconName: "Snowflake" },
    ],
    benefits: [
      { title: "Space-Efficient", description: "Cryotherapy without a large dedicated room.", metric: "Compact" },
      { title: "Dry Cold", description: "Cold therapy without getting wet.", metric: "No Immersion" },
    ],
    specGroups: [
      {
        category: "Key Details",
        items: [
          { label: "Type", value: "Mini cryotherapy chamber" },
          { label: "Capacity", value: "1 person" },
          { label: "Operation", value: "Trained operator required" },
          { label: "Site Needs", value: "Specified power supply and ventilation" },
        ],
      },
    ],
    specsPending: true,
    included: ["Cryotherapy chamber", "Operator controls", "User and safety manual"],
    faqs: [
      { question: "What is a mini cryotherapy chamber?", answer: "A compact single-person cryotherapy unit that gives short, very cold sessions in a smaller footprint than a walk-in chamber." },
      { question: "Arctic Pod or Arctic Cube: which should I choose?", answer: "The Arctic Pod suits centres short on space; the Arctic Cube is the larger whole-body chamber. We will help you compare them for your room and footfall." },
      { question: "Does the Arctic Pod need a trained operator?", answer: "Yes. Every session is run and monitored by a trained operator, and operator training is part of handover." },
    ],
    keywords: ["mini cryotherapy chamber", "compact cryo chamber", "single person cryotherapy", "cryotherapy machine India", "Arctic Pod"],
    related: ["arctic-cube-cryotherapy-chamber", "arctic-flex-foldable-cold-plunge", "arctic-ring-round-cold-plunge"],
  }),

  /* ---------------------------------------------------------------- */
  /* Serene chairs                                                     */
  /* ---------------------------------------------------------------- */
  "serene-classic-massage-chair": detail({
    id: "serene-classic-massage-chair",
    family: "chair",
    subtitle: "Full-Body Massage Chair",
    tagline: "An everyday massage chair that's simple for anyone to use.",
    overview: [
      "The Serene Classic is a full-body massage chair for homes, lounges and waiting areas. Choose an automatic programme, recline and let the chair do the rest.",
      "It sits between the compact Serene lounge chairs and the flagship Serene Elite in the range, giving a full-body massage experience at an accessible level.",
    ],
    heading: "Full-Body Mechanical Massage",
    mechanism: "Massage rollers and airbags work along the back and body in automatic programmes while the chair reclines into a relaxed position.",
    points: ["Automatic programmes for easy use.", "Recline for a relaxed position.", "Full-body coverage."],
    features: [
      { title: "Automatic Programmes", description: "Start a full session with one touch.", iconName: "Sliders" },
      { title: "Recline", description: "Lie back into a relaxed position.", iconName: "Armchair" },
      { title: "Full-Body Coverage", description: "Back, seat and legs in one session.", iconName: "Activity" },
    ],
    benefits: [
      { title: "Everyday Relaxation", description: "Unwind after work or training.", metric: "Full Body" },
      { title: "Easy to Use", description: "Simple controls for all ages.", metric: "One Touch" },
    ],
    specGroups: [{ category: "Key Details", items: [{ label: "Type", value: "Full-body massage chair" }, { label: "Controls", value: "Automatic programmes" }] }],
    specsPending: true,
    included: ["Massage chair", "Controller", "User manual"],
    faqs: [
      { question: "What does a full-body massage chair do?", answer: "It massages the back, seat and legs with rollers and airbags in automatic programmes, so you can relax without adjusting anything." },
      { question: "Serene Classic or Serene Elite: what is the difference?", answer: "The Serene Classic is an everyday full-body chair; the Serene Elite is the flagship with a 4D mechanism and body scan. We can compare both for you." },
      { question: "Is the Serene Classic good for a waiting area or lounge?", answer: "Yes. Its simple one-touch programmes make it easy for guests and visitors to use." },
    ],
    keywords: ["full body massage chair India", "massage chair for home", "automatic massage chair", "massage chair for lounge", "Serene Classic"],
    related: ["serene-elite-massage-chair", "serene-lounge-lite-massage-chair", "serene-360-swivel-massage-chair"],
  }),

  "serene-lounge-lite-massage-chair": detail({
    id: "serene-lounge-lite-massage-chair",
    family: "chair",
    subtitle: "Compact Massage Armchair with Kneading, Heat & Airbags",
    tagline: "A massage chair that looks like lounge furniture and weighs just 9.1 kg.",
    overview: [
      "The Serene Lounge Lite is a compact massage armchair that looks like everyday lounge furniture. At 730 × 590 × 670 mm and 9.1 kg, it moves easily between rooms and fits where a full-size massage chair never could.",
      "Kneading and heat work on the back, shaped to support it comfortably, while four airbags on each side and four on the hips squeeze gently at different intensities.",
      "It includes a lift function designed with older users in mind, and a 15-minute auto timer ends each session on its own, so it is simple to use without help.",
      "It runs from a 12 V, 4 A adapter and comes in PU upholstery, with other materials and colours available.",
    ],
    heading: "Kneading, Heat and Airbag Compression",
    mechanism: "Kneading rollers with heat work along the back while airbags in the sides and hips inflate and release at different intensities.",
    points: [
      "Kneading and heating on the back.",
      "4 airbags on each side and 4 on the hips.",
      "Lift function designed with older users in mind.",
      "15-minute auto timer.",
    ],
    features: [
      { title: "Back Kneading & Heat", description: "Ergonomic kneading with warmth for the back.", iconName: "Flame" },
      { title: "12 Airbags", description: "4 on each side and 4 on the hips, at different intensities.", iconName: "Wind" },
      { title: "Lift Function", description: "Designed with older users in mind.", iconName: "Armchair" },
      { title: "15-Minute Auto Timer", description: "Each session ends on its own.", iconName: "Sliders" },
      { title: "Lightweight", description: "9.1 kg, easy to move between rooms.", iconName: "Move" },
    ],
    benefits: [
      { title: "Fits Any Room", description: "Armchair-sized at 730 × 590 × 670 mm.", metric: "Compact" },
      { title: "Easy to Move", description: "Light enough to reposition by hand.", metric: "9.1 kg" },
      { title: "Simple to Use", description: "Auto timer and easy controls.", metric: "15 min" },
    ],
    specGroups: [
      {
        category: "Massage",
        items: [
          { label: "Back", value: "Kneading with heating" },
          { label: "Airbags", value: "4 on each side, 4 on the hips, adjustable intensity" },
          { label: "Lift Function", value: "Yes, designed for older users" },
          { label: "Auto Timer", value: "15 minutes" },
        ],
      },
      {
        category: "Size & Build",
        items: [
          { label: "Size", value: "730 × 590 × 670 mm" },
          { label: "Weight", value: "9.1 kg" },
          { label: "Upholstery", value: "PU (other materials and colours available)" },
          { label: "Power", value: "12 V, 4 A adapter" },
        ],
      },
    ],
    included: ["Serene Lounge Lite massage armchair", "Controller", "Power adapter", "User manual"],
    environments: [
      { type: "Senior Living", description: "Easy, lightweight relaxation seating for resident rooms and lounges." },
      { type: "Private Residences", description: "A massage chair that blends in with living-room furniture." },
      { type: "Hotels & Waiting Areas", description: "A compact comfort amenity for guests and visitors." },
    ],
    faqs: [
      { question: "How big is the Serene Lounge Lite massage chair?", answer: "It measures 730 × 590 × 670 mm, about the size of an armchair, and weighs 9.1 kg." },
      { question: "Does the Serene Lounge Lite have heat?", answer: "Yes. The back massage combines kneading with heating." },
      { question: "Is the Serene Lounge Lite suitable for elderly users?", answer: "It has a lift function designed with older users in mind, simple controls and a 15-minute auto timer. Check with a doctor that massage suits each person." },
      { question: "How many airbags does it have?", answer: "Twelve: four on each side and four on the hips, with different intensities." },
      { question: "What power does the Serene Lounge Lite need?", answer: "It runs from the supplied 12 V, 4 A adapter on a standard power point." },
    ],
    keywords: [
      "mini massage chair",
      "compact massage armchair",
      "massage chair for elderly India",
      "lightweight massage chair",
      "massage chair with heat for home",
      "Serene Lounge Lite",
    ],
    related: ["serene-360-swivel-massage-chair", "massage-chair-mid-range-lion", "pulsewave-go-wireless-air-compression-boots"],
  }),

  "serene-360-swivel-massage-chair": detail({
    id: "serene-360-swivel-massage-chair",
    family: "chair",
    subtitle: "Swivel Massage Lounge Chair with 160° Electric Recline",
    tagline: "A relaxing massage in a chair that turns to face the room.",
    overview: [
      "The Serene 360 Swivel is a massage sofa chair on a rotating disc base, designed to look like a modern lounge armchair rather than a piece of equipment.",
      "A rotary kneading and tapping mechanism runs on a flexible rail that follows the curve of your back. Choose the full back, upper back or lower back, or hold the massage on one spot, with three strength levels for kneading and for tapping.",
      "The seat adds vibration (three levels) and heat. The backrest reclines electrically to 160° and the footrest rises to 75°, so you can lie back fully.",
      "A built-in Bluetooth speaker, scent function and negative-ion function complete the experience, and an auto shut-off ends the session after 10, 20 or 30 minutes. Colours can be customised for your interior.",
    ],
    heading: "Rotary Kneading and Tapping on a Flexible Rail",
    mechanism:
      "Massage heads knead in a rotary motion and tap along a flexible rail shaped to the back, while the seat vibrates and warms. The backrest and footrest move electrically into a reclined position.",
    points: [
      "Kneading and tapping, each with low, medium and high strength.",
      "Full back, upper back, lower back or fixed-point massage.",
      "Seat vibration (3 levels) and heating.",
      "Electric recline to 160°, footrest up to 75°.",
    ],
    features: [
      { title: "360° Rotating Base", description: "Turn to face the room, TV or window.", iconName: "RotateCw" },
      { title: "Kneading + Tapping", description: "Three strength levels for each.", iconName: "Activity" },
      { title: "Flexible Rail", description: "Follows the natural curve of the back.", iconName: "Move" },
      { title: "Seat Vibration & Heat", description: "Three vibration levels plus warmth.", iconName: "Flame" },
      { title: "160° Electric Recline", description: "Footrest rises to 75°.", iconName: "Maximize" },
      { title: "Bluetooth Speaker", description: "Play music or guided audio from your phone.", iconName: "Speaker" },
      { title: "Scent & Negative Ion", description: "Aroma and negative-ion functions.", iconName: "Sparkles" },
      { title: "Auto Shut-Off", description: "10, 20 or 30 minutes.", iconName: "Sliders" },
    ],
    benefits: [
      { title: "Furniture First", description: "A massage chair that looks like a designer armchair.", metric: "Swivel Lounge" },
      { title: "Deep Recline", description: "Lie back to 160° with the footrest raised.", metric: "160°" },
      { title: "Low Power", description: "Runs at 96 W.", metric: "96 W" },
    ],
    specGroups: [
      {
        category: "Massage",
        items: [
          { label: "Back Mechanism", value: "Rotary kneading + tapping on a flexible rail" },
          { label: "Strength", value: "Kneading and tapping: low, medium, high" },
          { label: "Massage Areas", value: "Full back, upper back, lower back, fixed point" },
          { label: "Seat", value: "Vibration (3 levels) and heating" },
        ],
      },
      {
        category: "Comfort & Features",
        items: [
          { label: "Recline", value: "Electric, up to 160°" },
          { label: "Footrest", value: "Rises up to 75°" },
          { label: "Base", value: "360° rotating disc base" },
          { label: "Extras", value: "Bluetooth speaker, scent function, negative-ion function" },
          { label: "Auto Shut-Off", value: "10, 20 or 30 minutes" },
          { label: "Colours", value: "Customisable" },
        ],
      },
      {
        category: "Size & Power",
        items: [
          { label: "Size", value: "L 114 × W 68 × H 116 cm" },
          { label: "Power", value: "DC 24 V, 4 A, 96 W" },
        ],
      },
    ],
    included: ["Serene 360 Swivel massage chair", "Controller", "Power adapter", "User manual"],
    environments: [
      { type: "Private Residences", description: "A statement armchair for living rooms and bedrooms." },
      { type: "Hotel Suites & Executive Lounges", description: "A premium relaxation chair that suits designed interiors." },
      { type: "Senior Living", description: "Comfortable recline with simple controls for shared lounges." },
    ],
    faqs: [
      { question: "Does the Serene 360 Swivel chair rotate?", answer: "Yes. It sits on a rotating disc base so you can turn to face the room, TV or window." },
      { question: "How far does the Serene 360 Swivel recline?", answer: "The backrest reclines electrically to 160° and the footrest rises to 75°." },
      { question: "What massage does it give?", answer: "Rotary kneading and tapping on a flexible rail for the full, upper or lower back, or a fixed point, plus vibration and heat in the seat." },
      { question: "How big is the Serene 360 Swivel?", answer: "It measures 114 cm long, 68 cm wide and 116 cm high." },
      { question: "How much power does it use?", answer: "It runs at 96 W (DC 24 V, 4 A) from a standard power point." },
      { question: "Can I choose the colour of the Serene 360 Swivel?", answer: "Yes. Colours can be customised to suit your interior; ask us for the options." },
    ],
    keywords: [
      "swivel massage chair",
      "massage sofa chair",
      "designer massage chair India",
      "recliner massage chair with Bluetooth speaker",
      "massage chair for living room",
      "Serene 360 Swivel",
    ],
    related: ["serene-lounge-lite-massage-chair", "serene-elite-massage-chair", "massage-chair-mid-range-lion"],
  }),

  /* ---------------------------------------------------------------- */
  /* PulseWave Recover                                                 */
  /* ---------------------------------------------------------------- */
  "pulsewave-recover-air-compression-recovery-system": detail({
    id: "pulsewave-recover-air-compression-recovery-system",
    family: "compression",
    // Model HY1165 (Hightop), from the supplier photos and catalogue page shared Nov 2026. Chamber count and
    // pressure range not given yet, so specsPending stays on.
    subtitle: "Air Compression Recovery System with Heat and Removable Lining",
    tagline: "Heated, cord-free leg compression with a lining you can take out and wash.",
    overview: [
      "The PulseWave Recover is an air compression recovery system that inflates and releases chambers along the legs in sequence, for a relaxing, massage-like squeeze after training or a long day on your feet.",
      "The sleeves wrap 360° around each leg and close with a full-length zip. A high-power DC air pump does the work, a heating function adds gentle warmth, and a 2200 mAh battery lets sessions run without a cable.",
      "Settings are made on an LCD hand controller with a body diagram on screen. The white inner lining unzips and comes out for washing, which makes the Recover a practical choice for gyms, studios and clinics where several people share the same sleeves. A carry bag is included.",
    ],
    heading: "Sequential Air Compression with Warmth",
    mechanism: "Air chambers in the leg sleeves inflate in sequence from the feet upwards, then release, creating a rhythmic compression massage, with optional warmth from the heating function.",
    points: ["Chambers inflate in sequence from the feet upwards.", "Heating function for gentle warmth.", "Removable, washable lining for easy cleaning."],
    features: [
      { title: "Removable Lining", description: "Unzip and wash the inner lining between users.", iconName: "Sparkles" },
      { title: "Heating Function", description: "Gentle warmth during the session.", iconName: "Flame" },
      { title: "Cord-Free Sessions", description: "Built-in 2200 mAh battery.", iconName: "Zap" },
      { title: "LCD Hand Controller", description: "Clear screen with a body diagram for easy setup.", iconName: "Sliders" },
      { title: "360° Wrap", description: "Sleeves wrap fully around the leg and close with a long zip.", iconName: "Wind" },
    ],
    benefits: [
      { title: "Hygienic for Shared Use", description: "Washable lining suits gyms and studios.", metric: "Washable" },
      { title: "Warm & Relaxing", description: "Compression and gentle heat together.", metric: "Heated" },
    ],
    specGroups: [
      {
        category: "Key Details",
        items: [
          { label: "Type", value: "Air compression leg sleeves" },
          { label: "Heating", value: "Yes" },
          { label: "Battery", value: "2200 mAh rechargeable" },
          { label: "Controller", value: "LCD hand controller" },
          { label: "Air Pump", value: "High-power DC air pump" },
          { label: "Fit", value: "360° wrap-around sleeves with full-length zip" },
          { label: "Lining", value: "Removable, washable" },
        ],
      },
    ],
    specsPending: true,
    included: ["LCD hand controller", "Pair of leg sleeves with removable lining", "Charging cable", "Carry bag", "User manual"],
    faqs: [
      { question: "What do air compression boots do?", answer: "They inflate and release air chambers along the legs in sequence, giving a rhythmic, massage-like squeeze that many people find relaxing after exercise." },
      { question: "Can the PulseWave Recover lining be washed?", answer: "Yes. The inner lining unzips and comes out for washing, which helps keep shared sleeves clean." },
      { question: "Does the PulseWave Recover have heat?", answer: "Yes. It has a heating function that adds gentle warmth during the session." },
      { question: "How long is a compression session?", answer: "Typically 20 to 30 minutes, or as advised." },
      { question: "PulseWave Recover or PulseWave Go: which should I choose?", answer: "The Recover adds heat and a washable lining, which suits shared use in gyms and clinics; the PulseWave Go has its controllers built into the boots for personal use. We can help you compare." },
    ],
    keywords: ["air compression boots", "heated compression boots", "compression recovery system India", "leg compression massager", "recovery boots for gym", "PulseWave Recover"],
    related: ["pulsewave-max-8-chamber-air-compression-recovery-system", "pulsewave-go-wireless-air-compression-boots"],
  }),

  /* ---------------------------------------------------------------- */
  /* Thrum minis                                                       */
  /* ---------------------------------------------------------------- */
  "thrum-mini-massage-gun": detail({
    id: "thrum-mini-massage-gun",
    family: "gun",
    // Pocket massage gun (HealthPal sample), from the client's photos of the boxed unit, Nov 2026.
    subtitle: "Pocket Percussion Massage Gun with 5 Attachments",
    tagline: "A massage gun small enough to go everywhere you train.",
    overview: [
      "The Thrum Mini is a pocket-sized percussion massage gun in a cream and champagne finish that fits in the palm, a gym bag, a desk drawer or a carry-on. It is made for sports recovery, a quick reset at the office, massage at home and travel.",
      "Five interchangeable heads cover broad and targeted massage: a soft foam ball, a firm round ball, a dual-ball head for either side of the spine and neck, a spiked scalp head and a soft silicone brush head.",
      "One button turns it on and steps through the levels, shown on five indicator lights, and it charges over USB-C. It comes boxed with all five heads, a charging cable and a user manual, ready for retail and corporate gifting.",
    ],
    heading: "Percussive Massage",
    mechanism: "A motor drives the attachment in rapid, short strokes against the muscle for a vibrating, kneading massage.",
    points: ["Rapid percussive strokes relax tight muscles.", "Five heads for different areas.", "Small enough for a pocket or bag."],
    features: [
      { title: "5 Attachments", description: "Foam ball, round ball, dual-ball, scalp and silicone brush heads.", iconName: "Layers" },
      { title: "Pocket Size", description: "Fits in the palm and in any bag.", iconName: "Zap" },
      { title: "One-Button Control", description: "On, off and level from a single button, with level lights.", iconName: "Sliders" },
      { title: "USB-C Charging", description: "Charges from the same cable as most phones.", iconName: "Smartphone" },
    ],
    benefits: [
      { title: "Take It Anywhere", description: "Warm up or cool down wherever you train.", metric: "Pocket Size" },
      { title: "Versatile", description: "Five heads for different muscle groups.", metric: "5 Heads" },
    ],
    specGroups: [
      {
        category: "Key Details",
        items: [
          { label: "Type", value: "Pocket percussion massage gun" },
          { label: "Attachments", value: "5: soft foam ball, round ball, dual-ball, scalp head, silicone brush" },
          { label: "Controls", value: "Single button with 5 level indicator lights" },
          { label: "Charging", value: "USB-C" },
          { label: "Finish", value: "Cream and champagne" },
        ],
      },
    ],
    specsPending: true,
    included: ["Thrum Mini massage gun", "5 attachments", "USB-C charging cable", "User manual", "Gift box"],
    faqs: [
      { question: "What is a mini massage gun?", answer: "A smaller, lighter percussion massager that gives the same rapid-stroke massage as a full-size gun but fits in a pocket or bag." },
      { question: "Which attachments come with the Thrum Mini?", answer: "Five: a soft foam ball for general use, a firm round ball for larger muscles, a dual-ball head for either side of the spine and neck, a spiked scalp head and a soft silicone brush head." },
      { question: "How do I charge the Thrum Mini?", answer: "With the supplied USB-C cable. Don't use it while it is charging." },
      { question: "How long should I use the {name} on one muscle?", answer: "About 1 to 2 minutes per area, starting on the lowest setting." },
      { question: "Thrum Mini or Thrum Lite: which should I choose?", answer: "The Thrum Mini is the most portable and comes with five heads; the Thrum Lite is a slim mini gun with four speeds, four heads and up to 8 hours per charge. We can help you compare." },
    ],
    keywords: ["mini massage gun", "pocket massage gun", "portable massage gun India", "massage gun for gym", "corporate gift massage gun", "Thrum Mini"],
    related: ["thrum-mini-sonic-massage-gun", "thrum-lite-massage-gun", "thrum-pro-massage-gun"],
  }),

  "thrum-mini-sonic-massage-gun": detail({
    id: "thrum-mini-sonic-massage-gun",
    family: "sonic",
    // LunaWave sonic massager (MSTAR sample, model IS0227): box photos plus the client's product notes, Nov 2026.
    // Battery size not known yet, so it is not stated. Supplier claims about cells, metabolism and lymphatic
    // drainage are left out (wellness wording only).
    subtitle: "Sonic Facial Massager for Face, Scalp and Body",
    tagline: "Gentle sonic pulses for the face, scalp and body, with three modes and four massage heads.",
    overview: [
      "The Thrum Mini Sonic is a sleek, lightweight sonic facial massager that uses Korean sonic massage technology. Instead of the hammering strokes of a massage gun, it sends gentle sonic pulses through the head for a relaxing massage of the face, scalp and body.",
      "Three sonic modes match the area you are working on: facial sonic massage at about 120 pulses a minute, scalp sonic massage at about 240 and body sonic massage at about 480. Mode, intensity and power are set from three buttons with level lights.",
      "Four massage heads are included: a cone head for precise pressure-point massage, a T-bar head for gliding along the face, neck and shoulders, an octopus head for relaxing scalp massage and a disc head for gentle facial care and cleansing. It has a white body with a rose-gold ring and comes in Cloud, Cherry or Lavender.",
    ],
    heading: "Sonic Pulse Massage",
    mechanism: "A sonic motor sends gentle pulses through the attached head into the skin and muscle, at a rate set by the chosen mode, for a soft, relaxing massage.",
    points: ["Facial mode: about 120 pulses a minute.", "Scalp mode: about 240 pulses a minute.", "Body mode: about 480 pulses a minute."],
    features: [
      { title: "3 Sonic Modes", description: "Facial, scalp and body modes, each with its own pulse rate.", iconName: "Zap" },
      { title: "4 Massage Heads", description: "Cone, T-bar, octopus and disc heads.", iconName: "Layers" },
      { title: "Face, Scalp & Body", description: "Made for everyday self-care, not just after training.", iconName: "Sparkles" },
      { title: "Light & Portable", description: "Sleek and easy to carry.", iconName: "Move" },
    ],
    benefits: [
      { title: "Everyday Self-Care", description: "A calm face and scalp massage at home or on the go.", metric: "3 Modes" },
      { title: "Three Colours", description: "Cloud, Cherry or Lavender.", metric: "3 Colours" },
    ],
    specGroups: [
      {
        category: "Key Details",
        items: [
          { label: "Type", value: "Handheld sonic facial massager" },
          { label: "Modes", value: "Facial (~120 pulses/min), scalp (~240 pulses/min), body (~480 pulses/min)" },
          { label: "Heads", value: "4: cone, T-bar, octopus (scalp), disc (face care and cleansing)" },
          { label: "Controls", value: "Power, mode and intensity buttons with level lights" },
          { label: "Rated Input", value: "5 V, 0.8 A" },
          { label: "Colours", value: "Cloud, Cherry, Lavender" },
        ],
      },
    ],
    specsPending: true,
    included: ["Thrum Mini Sonic massager", "4 massage heads (cone, T-bar, octopus, disc)", "Charging cable", "User manual", "Gift box"],
    faqs: [
      { question: "What is a sonic facial massager?", answer: "A handheld massager that uses gentle sonic pulses instead of the hammering strokes of a percussion gun. It feels soft enough for the face, scalp and neck." },
      { question: "What are the three modes?", answer: "Facial sonic massage at about 120 pulses a minute, scalp sonic massage at about 240 and body sonic massage at about 480." },
      { question: "Which heads come with the Thrum Mini Sonic?", answer: "Four: a cone head for precise pressure points, a T-bar head for gliding along the face, neck and shoulders, an octopus head for the scalp and a disc head for gentle facial care and cleansing." },
      { question: "Thrum Mini or Thrum Mini Sonic: what is the difference?", answer: "The Thrum Mini is a pocket percussion gun for muscles after training; the Mini Sonic is a gentle sonic massager for the face, scalp and body." },
    ],
    keywords: ["sonic facial massager", "sonic face massager", "scalp massager", "facial massager India", "handheld sonic massager", "Thrum Mini Sonic"],
    related: ["thrum-mini-massage-gun", "luma-mask-duo-led-face-neck-mask", "thrum-lite-massage-gun"],
  }),

};
