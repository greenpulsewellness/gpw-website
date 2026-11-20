import type { ProductDetail, ProductFaq, ProductFeature, ProductSpecGroup } from "./products-data";

/**
 * Detail pages for the products added in the November 2026 catalogue refresh.
 *
 * Specs come from the supplier material the client shared on 19 Nov 2026 (WEBSITE UPDATES folder):
 * Halo 1A = FBG-1T11A catalogue page, Arctic Cube = GUO nitrogen chamber sheet, Serene Lounge Lite =
 * Hightop HY-6441, Serene 360 Swivel = Medior MD-88828D. Products without a spec sheet yet
 * (`specsPending`) describe only what is confirmed and say full specs come with the quote; never
 * invent figures for them.
 *
 * FAQs are written as the questions people actually search, answered in the first sentence
 * (they feed the FAQPage structured data). Wellness wording only: no treatment claims, no prices.
 */

type Family = "sauna" | "plunge" | "cryo" | "chair" | "compression" | "gun";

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
      "It makes a natural partner for a cold plunge such as the Arctic Oval or Arctic Ring if you want to build a contrast routine at home, and for compression boots after training.",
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

  "arctic-oval-cold-plunge": {
    overview: [
      "If you are setting up a recovery corner at home, the Arctic Oval pairs naturally with a single-person infrared sauna such as the Halo 1 or Halo 1A for a heat-then-cold routine.",
      "Choose the Arctic Oval if you want a simple, space-friendly plunge for one; choose the Arctic Octa for two people at once, or the Arctic Steel and Arctic Barrel for a more premium or outdoor look.",
    ],
    points: ["Sized for homes, studios and smaller gyms."],
    features: PLUNGE_FEATURES,
    benefits: [
      { title: "Daily Ready", description: "Water held at your temperature, ready when you are.", metric: "Always On" },
      { title: "Pairs with Heat", description: "Build a sauna-and-plunge routine at home.", metric: "Contrast" },
    ],
    environments: PLUNGE_ENVIRONMENTS,
    included: ["Installation and chiller setup by our team", "Water-care routine at handover"],
    faqs: PLUNGE_CARE_FAQS,
  },

  "arctic-octa-cold-plunge": {
    overview: [
      "Two-person plunges help busy floors move people through faster: teammates, training partners or couples can plunge together instead of queuing for a single tub.",
      "Pair it with a group sauna such as the Halo 3 or Halo Hybrid 3 for a shared contrast area, or with PulseWave compression for a full team recovery room.",
    ],
    points: ["Suits gyms, teams and spas with steady footfall."],
    features: PLUNGE_FEATURES,
    benefits: [
      { title: "Faster Throughput", description: "Two people per session on busy floors.", metric: "2× Capacity" },
      { title: "Centrepiece Shape", description: "An eight-sided tub that stands out on a recovery floor.", metric: "Octagonal" },
    ],
    environments: PLUNGE_ENVIRONMENTS,
    included: ["Installation and chiller setup by our team", "Water-care routine at handover"],
    faqs: [
      { question: "Arctic Octa or Arctic Tub: which is better for a gym?", answer: "The Arctic Octa lets two people plunge together; the Arctic Tub is a full-size single tub with two-stage filtration. We can help you choose based on your footfall and space." },
      ...PLUNGE_CARE_FAQS,
    ],
  },

  "arctic-steel-stainless-steel-cold-plunge-tub": {
    overview: [
      "Stainless steel suits wet, high-use environments and keeps its clean look over time, so the Arctic Steel works as well on a hotel pool deck or spa floor as in a private home gym.",
      "It pairs well with the Halo saunas for contrast therapy and gives a more premium finish than a composite tub.",
    ],
    points: ["A premium finish suited to spas, hotels and high-end homes."],
    features: PLUNGE_FEATURES,
    benefits: [
      { title: "Built to Last", description: "Stainless steel suits wet, busy recovery areas.", metric: "Durable" },
      { title: "Design-Led", description: "A clean, modern look for premium interiors.", metric: "Premium" },
    ],
    environments: PLUNGE_ENVIRONMENTS,
    included: ["Installation and chiller setup by our team", "Water-care routine at handover"],
    faqs: [
      { question: "Arctic Steel or Arctic Barrel: which should I choose?", answer: "The Arctic Steel is an oval stainless tub with a sleek, modern look; the Arctic Barrel is an upright drum in steel or wood that takes less floor space. We can share photos of both." },
      ...PLUNGE_CARE_FAQS,
    ],
  },

  "arctic-barrel-cold-plunge-drum": {
    overview: [
      "Barrel plunges are popular at resorts and wellness retreats because they look at home outdoors, next to a sauna cabin, pool or garden, and take up little floor space.",
      "Pair the wood finish with a timber sauna for a Nordic-style contrast area, or the steel finish with a modern gym recovery zone.",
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
      { question: "Can a barrel cold plunge be placed outdoors?", answer: "Yes, barrel plunges are popular outdoors. Tell us the location and we will plan shade, power, water and drainage, and suggest the best finish." },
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

  "pulsewave-restore-air-compression-recovery-system": {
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
      "For deeper, longer sessions, look at the full-size Thrum Pro or Thrum Deep; for a different feel in the same small size, the Thrum Mini Sonic.",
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
      "It is ideal for quick, focused relief on the shoulders, upper back, calves and forearms before and after training, at the desk or while travelling.",
      "For more attachments in the same small size, look at the Thrum Mini; for longer, deeper sessions, the full-size Thrum Pro or Thrum Deep.",
    ],
    points: ["Ideal for quick sessions on the go."],
    features: [
      { title: "Travel-Friendly", description: "Fits a carry-on, gym bag or drawer.", iconName: "Move" },
      { title: "Gift-Ready", description: "A popular choice for corporate and retail gifting.", iconName: "Award" },
      { title: "Bulk Supply", description: "Available for gyms, teams and retail.", iconName: "Users" },
    ],
    benefits: [{ title: "Gift-Ready", description: "Popular for corporate and retail gifting.", metric: "Gifting" }],
    environments: [{ type: "Corporate Offices", description: "A desk-side tool for a quick reset." }],
    faqs: [
      { question: "Is the {name} as good as a full-size massage gun?", answer: "It gives the same type of percussive massage in a smaller, lighter body, which suits quick sessions and travel. For longer, deeper sessions a full-size Thrum may suit you better." },
      ...GUN_FAQS,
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
  "arctic-oval-cold-plunge": "Arctic Oval",
  "arctic-octa-cold-plunge": "Arctic Octa",
  "arctic-steel-stainless-steel-cold-plunge-tub": "Arctic Steel",
  "arctic-barrel-cold-plunge-drum": "Arctic Barrel",
  "arctic-cube-cryotherapy-chamber": "Arctic Cube",
  "arctic-pod-mini-cryotherapy-chamber": "Arctic Pod",
  "serene-classic-massage-chair": "Serene Classic",
  "serene-lounge-lite-massage-chair": "Serene Lounge Lite",
  "serene-360-swivel-massage-chair": "Serene 360 Swivel",
  "pulsewave-restore-air-compression-recovery-system": "PulseWave Restore",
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
    related: ["infrared-sauna-single-full-spectrum-mstar", "infrared-sauna-double-full-spectrum-mstar", "sauna-blanket-rl301"],
  }),

  /* ---------------------------------------------------------------- */
  /* Arctic plunges — spec sheets still to come                         */
  /* ---------------------------------------------------------------- */
  "arctic-oval-cold-plunge": detail({
    id: "arctic-oval-cold-plunge",
    family: "plunge",
    subtitle: "Oval Single-Person Cold Plunge with Chiller",
    tagline: "Everyday cold plunges at home, with no ice to buy.",
    overview: [
      "The Arctic Oval is a single-person cold plunge with a smooth oval tub and a chiller that cools and holds the water at your chosen temperature, so you can plunge every day without buying or carrying ice.",
      "Its compact, rounded shape makes a seated plunge comfortable and suits home recovery spaces, boutique studios, physio practices and smaller gyms.",
      "The chiller keeps the water circulating between sessions. GreenPulse Wellness plans the water fill, drainage and power point with you before installation.",
    ],
    heading: "Chilled, Circulated Cold Water",
    mechanism: "A chiller cools and circulates the water, keeping it at a steady set temperature between sessions.",
    points: ["Holds a steady water temperature without ice.", "Oval shape for a comfortable seated plunge.", "Compact enough for smaller rooms."],
    features: [
      { title: "Oval Tub", description: "A comfortable seated shape for one person.", iconName: "Layers" },
      { title: "Chiller", description: "Cools and holds the water at your chosen temperature.", iconName: "Snowflake" },
      { title: "Circulation", description: "Water keeps moving between sessions.", iconName: "Wind" },
    ],
    benefits: [
      { title: "No Ice Needed", description: "The chiller does the work between sessions.", metric: "Set & Hold" },
      { title: "Space-Friendly", description: "A single-person size for homes and studios.", metric: "1 Person" },
    ],
    specGroups: [{ category: "Key Details", items: [{ label: "Type", value: "Cold plunge with chiller" }, { label: "Shape", value: "Oval" }, { label: "Capacity", value: "1 person" }] }],
    specsPending: true,
    included: ["Oval cold plunge tub", "Chiller unit", "User manual"],
    faqs: [
      {
        question: "Do I need ice for the Arctic Oval cold plunge?",
        answer: "No. The chiller cools the water and holds it at the temperature you set, so there is no ice to buy.",
      },
      {
        question: "How many people fit in the Arctic Oval?",
        answer: "It is a single-person plunge. For two people at once, see the Arctic Octa.",
      },
      {
        question: "Can a cold plunge be installed at home in India?",
        answer: "Yes. The Arctic Oval is sized for homes. It needs a power point, a way to fill it with water and a place to drain it, which we plan with you before delivery.",
      },
      {
        question: "Can I use a cold plunge after a sauna?",
        answer: "Many people alternate sauna and cold plunge, known as contrast therapy. Follow the advice of your wellness professional on timing and temperature.",
      },
    ],
    keywords: ["cold plunge for home", "oval cold plunge tub", "ice bath with chiller", "cold plunge India", "single person ice bath", "Arctic Oval"],
    related: ["arctic-octa-cold-plunge", "cold-plunge-single-round-yg", "arctic-steel-stainless-steel-cold-plunge-tub"],
  }),

  "arctic-octa-cold-plunge": detail({
    id: "arctic-octa-cold-plunge",
    family: "plunge",
    subtitle: "Octagonal Two-Person Cold Plunge with Chiller",
    tagline: "A cold plunge built for sharing.",
    overview: [
      "The Arctic Octa is an octagonal cold plunge large enough for two people, with a chiller that keeps the water at a steady set temperature so it is ready whenever your members or guests are.",
      "It suits gyms, team facilities, spas and recovery studios that want a shared cold-water station, and its eight-sided shape makes a distinctive centrepiece on a recovery floor.",
    ],
    heading: "Chilled, Circulated Cold Water",
    mechanism: "A chiller cools and circulates the water, keeping it at a steady set temperature between sessions.",
    points: ["Room for two people at once.", "Holds a steady water temperature without ice.", "A distinctive octagonal shape."],
    features: [
      { title: "Octagonal Tub", description: "Space for two people to plunge together.", iconName: "Layers" },
      { title: "Chiller", description: "Keeps the water at your chosen temperature.", iconName: "Snowflake" },
      { title: "Circulation", description: "Water keeps moving between sessions.", iconName: "Wind" },
    ],
    benefits: [
      { title: "Shared Sessions", description: "Two guests can use it at the same time.", metric: "2 Persons" },
      { title: "No Ice Needed", description: "The chiller does the work between sessions.", metric: "Set & Hold" },
    ],
    specGroups: [{ category: "Key Details", items: [{ label: "Type", value: "Cold plunge with chiller" }, { label: "Shape", value: "Octagonal" }, { label: "Capacity", value: "2 persons" }] }],
    specsPending: true,
    included: ["Octagonal cold plunge tub", "Chiller unit", "User manual"],
    faqs: [
      { question: "How many people can use the Arctic Octa at once?", answer: "Two people can plunge together, which suits gyms, teams and shared recovery spaces." },
      { question: "Is the Arctic Octa suitable for a gym?", answer: "Yes. Its two-person size and chiller make it a practical shared cold plunge station for gyms and sports facilities." },
      { question: "Does a cold plunge need a drain?", answer: "You need a way to fill and drain the tub. GreenPulse Wellness plans the water and drainage with you before installation." },
    ],
    keywords: ["2 person cold plunge", "octagonal cold plunge", "gym ice bath", "commercial cold plunge India", "shared ice bath with chiller", "Arctic Octa"],
    related: ["arctic-oval-cold-plunge", "cold-plunge-tub-new-ice-bath", "arctic-barrel-cold-plunge-drum"],
  }),

  "arctic-steel-stainless-steel-cold-plunge-tub": detail({
    id: "arctic-steel-stainless-steel-cold-plunge-tub",
    family: "plunge",
    subtitle: "Stainless Steel Oval Cold Plunge Tub with Chiller",
    tagline: "A premium stainless steel plunge that looks as good as it feels.",
    overview: [
      "The Arctic Steel is an oval cold plunge tub made from stainless steel, paired with a chiller that keeps the water at a steady set temperature.",
      "Stainless steel gives a clean, premium finish and smooth, easy-to-wipe surfaces, which makes the Arctic Steel a natural fit for luxury spas, hotel wellness floors, premium gyms and high-end homes.",
    ],
    heading: "Chilled, Circulated Cold Water",
    mechanism: "A chiller cools and circulates the water, keeping it at a steady set temperature between sessions.",
    points: ["Stainless steel tub with a premium finish.", "Holds a steady water temperature without ice.", "Smooth surfaces that are easy to clean."],
    features: [
      { title: "Stainless Steel Tub", description: "A durable, premium oval tub.", iconName: "ShieldCheck" },
      { title: "Chiller", description: "Keeps the water at your chosen temperature.", iconName: "Snowflake" },
      { title: "Easy-Clean Surfaces", description: "Smooth steel wipes clean between guests.", iconName: "Sparkles" },
    ],
    benefits: [
      { title: "Premium Finish", description: "Stainless steel suits high-end spas and homes.", metric: "Stainless Steel" },
      { title: "Easy Upkeep", description: "Smooth surfaces are simple to wipe clean.", metric: "Low Maintenance" },
    ],
    specGroups: [{ category: "Key Details", items: [{ label: "Type", value: "Cold plunge with chiller" }, { label: "Tub", value: "Stainless steel, oval" }] }],
    specsPending: true,
    included: ["Stainless steel cold plunge tub", "Chiller unit", "User manual"],
    faqs: [
      { question: "Why choose a stainless steel cold plunge?", answer: "Stainless steel is durable, has a premium look and its smooth surface is easy to keep clean, which suits spas, hotels and busy gyms." },
      { question: "Does the Arctic Steel come with a chiller?", answer: "Yes. A chiller cools the water and holds it at the temperature you set." },
      { question: "Can the Arctic Steel go outdoors?", answer: "Tell us where you plan to place it and we will confirm the right setup, including shade, power and drainage." },
    ],
    keywords: ["stainless steel cold plunge", "stainless steel ice bath tub", "luxury cold plunge India", "spa cold plunge with chiller", "Arctic Steel"],
    related: ["arctic-barrel-cold-plunge-drum", "cold-plunge-tub-new-ice-bath", "arctic-oval-cold-plunge"],
  }),

  "arctic-barrel-cold-plunge-drum": detail({
    id: "arctic-barrel-cold-plunge-drum",
    family: "plunge",
    subtitle: "Barrel-Style Cold Plunge Drum in Steel or Wood",
    tagline: "A deep, upright plunge that makes a statement indoors or out.",
    overview: [
      "The Arctic Barrel is an upright, barrel-style cold plunge available in a steel or wood finish, with a chiller that keeps the water at a steady set temperature.",
      "Its upright shape gives a deep plunge in a small floor area. The wood finish suits spa gardens, pool decks and resort cabanas, while the steel finish suits modern gyms and recovery studios.",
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
    specGroups: [{ category: "Key Details", items: [{ label: "Type", value: "Cold plunge drum with chiller" }, { label: "Finish", value: "Steel or wood" }] }],
    specsPending: true,
    included: ["Cold plunge drum", "Chiller unit", "User manual"],
    faqs: [
      { question: "What is a barrel cold plunge?", answer: "It is an upright, drum-shaped tub you sit or stand in, giving a deep plunge in a small floor area." },
      { question: "Which finish should I choose, steel or wood?", answer: "Wood suits spa gardens, decks and resorts; steel suits modern gyms and studios. We can share photos of both with your quote." },
      { question: "Does the Arctic Barrel need ice?", answer: "No. Its chiller cools the water and holds it at your chosen temperature." },
    ],
    keywords: ["barrel cold plunge", "wooden ice bath barrel", "cold plunge drum", "outdoor cold plunge India", "resort ice bath", "Arctic Barrel"],
    related: ["arctic-steel-stainless-steel-cold-plunge-tub", "arctic-octa-cold-plunge", "cold-plunge-tub-new-ice-bath"],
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
    included: ["Arctic Cube cryotherapy chamber", "Operator touchscreen controls", "Operator training", "User and safety manual"],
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
    related: ["arctic-pod-mini-cryotherapy-chamber", "cold-plunge-tub-new-ice-bath", "arctic-steel-stainless-steel-cold-plunge-tub"],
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
    related: ["arctic-cube-cryotherapy-chamber", "arctic-oval-cold-plunge", "cold-plunge-single-round-yg"],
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
    related: ["massage-chair-elite-ms131", "serene-lounge-lite-massage-chair", "serene-360-swivel-massage-chair"],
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
    related: ["serene-360-swivel-massage-chair", "serene-classic-massage-chair", "compression-boots-dj-sets"],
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
    related: ["serene-lounge-lite-massage-chair", "massage-chair-elite-ms131", "serene-classic-massage-chair"],
  }),

  /* ---------------------------------------------------------------- */
  /* PulseWave Restore                                                 */
  /* ---------------------------------------------------------------- */
  "pulsewave-restore-air-compression-recovery-system": detail({
    id: "pulsewave-restore-air-compression-recovery-system",
    family: "compression",
    subtitle: "Air Compression Recovery System with Removable Lining",
    tagline: "Leg compression recovery that's easy to keep clean between users.",
    overview: [
      "The PulseWave Restore is an air compression recovery system that inflates and releases chambers along the legs in sequence, for a relaxing, massage-like squeeze after training or a long day on your feet.",
      "Its inner lining can be removed and washed, which makes it a practical choice for gyms, studios and clinics where several people use the same sleeves.",
    ],
    heading: "Sequential Air Compression",
    mechanism: "Air chambers in the leg sleeves inflate in sequence from the feet upwards, then release, creating a rhythmic compression massage.",
    points: ["Chambers inflate in sequence from the feet upwards.", "Adjustable modes and pressure.", "Removable, washable lining for easy cleaning."],
    features: [
      { title: "Removable Lining", description: "Take out and wash the inner lining between users.", iconName: "Sparkles" },
      { title: "Sequential Compression", description: "A rhythmic squeeze that moves up the leg.", iconName: "Wind" },
      { title: "Adjustable Settings", description: "Choose a mode and pressure that feels right.", iconName: "Sliders" },
    ],
    benefits: [
      { title: "Hygienic for Shared Use", description: "Washable lining suits gyms and studios.", metric: "Washable" },
      { title: "Relaxing Recovery", description: "A comfortable way to unwind tired legs.", metric: "Air Compression" },
    ],
    specGroups: [{ category: "Key Details", items: [{ label: "Type", value: "Air compression recovery system" }, { label: "Lining", value: "Removable, washable" }] }],
    specsPending: true,
    included: ["Control unit", "Leg sleeves with removable lining", "Power or charging cable", "User manual"],
    faqs: [
      { question: "What do air compression boots do?", answer: "They inflate and release air chambers along the legs in sequence, giving a rhythmic, massage-like squeeze that many people find relaxing after exercise." },
      { question: "Can the PulseWave Restore lining be washed?", answer: "Yes. The inner lining is removable and washable, which helps keep shared sleeves clean." },
      { question: "How long is a compression session?", answer: "Typically 20 to 30 minutes, or as advised." },
      { question: "PulseWave Restore or PulseWave Go: which should I choose?", answer: "The Restore's washable lining suits shared use in gyms and clinics; the PulseWave Go is a wireless set for personal use. We can help you compare." },
    ],
    keywords: ["air compression boots", "compression recovery system India", "leg compression massager", "recovery boots for gym", "PulseWave Restore"],
    related: ["pulsewave-max-8-chamber-air-compression-recovery-system", "compression-boots-dj-sets", "pulsewave-pro-8-air-compression-recovery-system-8-chamber"],
  }),

  /* ---------------------------------------------------------------- */
  /* Thrum minis                                                       */
  /* ---------------------------------------------------------------- */
  "thrum-mini-massage-gun": detail({
    id: "thrum-mini-massage-gun",
    family: "gun",
    subtitle: "Mini Percussion Massage Gun with 5 Attachments",
    tagline: "A massage gun small enough to go everywhere you train.",
    overview: [
      "The Thrum Mini is a small, light percussion massage gun that goes in a gym bag, desk drawer or carry-on. Five interchangeable attachments let you switch between broad and targeted massage.",
      "It is the most portable model in the Thrum range and a popular choice for gyms, sports teams, retail and corporate gifting.",
    ],
    heading: "Percussive Massage",
    mechanism: "A motor drives the attachment in rapid, short strokes against the muscle for a vibrating, kneading massage.",
    points: ["Rapid percussive strokes relax tight muscles.", "Five attachments for different areas.", "Small enough for a pocket or bag."],
    features: [
      { title: "5 Attachments", description: "Switch heads for broad or targeted massage.", iconName: "Layers" },
      { title: "Mini Size", description: "Light and easy to carry.", iconName: "Zap" },
      { title: "Handheld Control", description: "Simple on-device controls.", iconName: "Sliders" },
    ],
    benefits: [
      { title: "Take It Anywhere", description: "Warm up or cool down wherever you train.", metric: "Pocket Size" },
      { title: "Versatile", description: "Five heads for different muscle groups.", metric: "5 Heads" },
    ],
    specGroups: [{ category: "Key Details", items: [{ label: "Type", value: "Mini handheld massage gun" }, { label: "Attachments", value: "5" }] }],
    specsPending: true,
    included: ["Thrum Mini massage gun", "5 attachments", "Charging cable", "User manual"],
    faqs: [
      { question: "What is a mini massage gun?", answer: "A smaller, lighter percussion massager that gives the same rapid-stroke massage as a full-size gun but fits in a pocket or bag." },
      { question: "How many attachments come with the Thrum Mini?", answer: "Five interchangeable attachments for broad and targeted massage." },
      { question: "How long should I use the {name} on one muscle?", answer: "About 1 to 2 minutes per area, starting on the lowest setting." },
      { question: "Thrum Mini or Thrum Lite: which should I choose?", answer: "The Thrum Mini is the most portable; the Thrum Lite is a full-size compact gun with a hot and cold head. We can help you compare." },
    ],
    keywords: ["mini massage gun", "portable massage gun India", "pocket massage gun", "massage gun for gym", "corporate gift massage gun", "Thrum Mini"],
    related: ["thrum-mini-sonic-massage-gun", "percussion-gun-jm04sa", "percussion-massager-jm003"],
  }),

  "thrum-mini-sonic-massage-gun": detail({
    id: "thrum-mini-sonic-massage-gun",
    family: "gun",
    subtitle: "Mini Massage Gun with Sonic Head",
    tagline: "Quick, focused muscle relief that fits in your bag.",
    overview: [
      "The Thrum Mini Sonic is a compact handheld massage gun fitted with a sonic head attachment for quick, targeted massage on the go.",
      "It pairs well with the Thrum Mini and the full-size Thrum guns, giving gyms, teams and retailers a compact option with a different feel.",
    ],
    heading: "Percussive Massage",
    mechanism: "A motor drives the sonic head in rapid, short strokes against the muscle for a vibrating, kneading massage.",
    points: ["Rapid percussive strokes relax tight muscles.", "Sonic head for focused massage.", "Compact and easy to carry."],
    features: [
      { title: "Sonic Head", description: "A dedicated head for focused massage.", iconName: "Zap" },
      { title: "Compact Size", description: "Light and easy to carry.", iconName: "Layers" },
      { title: "Handheld Control", description: "Simple on-device controls.", iconName: "Sliders" },
    ],
    benefits: [
      { title: "Quick Relief", description: "Fast, targeted relaxation between sessions.", metric: "Targeted" },
      { title: "Portable", description: "Fits a gym bag or desk drawer.", metric: "Mini Size" },
    ],
    specGroups: [{ category: "Key Details", items: [{ label: "Type", value: "Mini handheld massage gun" }, { label: "Attachment", value: "Sonic head" }] }],
    specsPending: true,
    included: ["Thrum Mini Sonic massage gun", "Sonic head attachment", "Charging cable", "User manual"],
    faqs: [
      { question: "What is a sonic head on a massage gun?", answer: "A dedicated attachment designed for focused, targeted massage on smaller areas." },
      { question: "Thrum Mini or Thrum Mini Sonic: what is the difference?", answer: "The Thrum Mini comes with five attachments for versatility; the Mini Sonic uses a single sonic head for focused massage." },
      { question: "How long should I use the {name} on one muscle?", answer: "About 1 to 2 minutes per area, starting on the lowest setting." },
    ],
    keywords: ["sonic massage gun", "mini massage gun", "handheld massager India", "travel massage gun", "Thrum Mini Sonic"],
    related: ["thrum-mini-massage-gun", "percussion-gun-jm04sa", "percussion-massager-jm019"],
  }),
};
