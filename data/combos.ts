/**
 * GreenPulse Wellness — equipment combos.
 *
 * Product detail data.
 * deliberately NOT stored here — combos are quoted on enquiry.
 *
 * Copy rule: wellness language only — never medical or treatment claims.
 * Site needs are indicative; confirm against supplier specs.
 */

import type { SolutionId } from "./home";

/* ------------------------------------------------------------------ */
/* Product short names → catalogue ids                                 */
/* ------------------------------------------------------------------ */

const P = {
  "Halo 1": "halo-1-infrared-sauna-single-full-spectrum",
  "Halo 1A": "halo-1a-infrared-sauna-single-full-spectrum",
  "Halo 2": "halo-2-infrared-sauna-2-person-full-spectrum",
  "Halo 3": "halo-3-infrared-sauna-3-person-full-spectrum",
  "Halo 2A": "halo-2a-infrared-sauna-2-person-full-spectrum",
  "Halo 2B": "halo-2b-infrared-sauna-2-person-black",
  "Halo 4A": "halo-4a-infrared-sauna-4-person-black",
  "Arctic Ring": "arctic-ring-round-cold-plunge",
  "Arctic Tub": "cold-plunge-tub-new-ice-bath",
  "Arctic Flex": "arctic-flex-foldable-cold-plunge",
  "Arctic Octa": "arctic-octa-cold-plunge",
  "Arctic Steel": "arctic-steel-stainless-steel-cold-plunge-tub",
  "Arctic Barrel": "arctic-barrel-cold-plunge-drum",
  "Arctic Barrel Steel": "arctic-barrel-steel-cold-plunge-drum",
  "Arctic Cube": "arctic-cube-cryotherapy-chamber",
  "Arctic Pod": "arctic-pod-mini-cryotherapy-chamber",
  "Luma Stand Pro": "led-therapy-full-stand-2",
  "Luma Cocoon": "luma-cocoon-full-body-led-light-therapy-bed",
  "Luma Cocoon Pro": "luma-cocoon-pro-full-body-led-light-therapy-bed",
  "Luma Go 500": "luma-go-portable-red-light-stand",
  "Luma Go 1000": "luma-go-1000-portable-red-light-stand",
  "Luma Go 1500": "luma-go-1500-portable-red-light-stand",
  "Luma Beam Quad": "luma-beam-quad-handheld-therapy-device",
  "Luma Beam Wand": "luma-beam-wand-handheld-laser",
  "Luma Beam Crown": "luma-beam-crown-laser-therapy-cap",
  "Luma Mask Duo": "luma-mask-duo-led-face-neck-mask",
  "Luma Shell": "led-mask-gy-bmh",
  "Luma Shell 2": "led-mask-gy-106a",
  "Oxa Cube Solo": "hbot-single-cube-chamber",
  "Oxa Cube Duo": "hbot-double-cube-chamber",
  "Serene Mid": "massage-chair-mid-range-lion",
  "Serene Elite": "serene-elite-massage-chair",
  "Serene Classic": "serene-classic-massage-chair",
  "Serene Lounge Lite": "serene-lounge-lite-massage-chair",
  "Serene 360 Swivel": "serene-360-swivel-massage-chair",
  "PulseWave Go": "pulsewave-go-wireless-air-compression-boots",
  "PulseWave Max": "pulsewave-max-8-chamber-air-compression-recovery-system",
  "PulseWave Recover": "pulsewave-recover-air-compression-recovery-system",
  "Thrum Lite": "thrum-lite-massage-gun",
  "Thrum Pro": "thrum-pro-massage-gun",
  "Thrum Deep": "thrum-deep-massage-gun",
  "Thrum Mini": "thrum-mini-massage-gun",
  "Thrum Mini Sonic": "thrum-mini-sonic-massage-gun",
  "Ember Wrap": "sauna-blanket-rl301",
  "Aurora Wrap": "aurora-wrap-red-light-therapy-blanket",
  "Frostfire Pad": "frostfire-pad-cold-heat-therapy-pad",
} as const;

export type ComboProductName = keyof typeof P;
export const comboProductId = (name: ComboProductName) => P[name];

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type ComboTier = "Essentials" | "Signature" | "Elite";
export type ComboFamily = "Revive" | "Rebound" | "Glow" | "Evergreen" | "Vital";

export type ComboSegment =
  | "gyms"
  | "spas"
  | "longevity"
  | "residential"
  | "corporate"
  | "teams"
  | "rehab"
  | "aesthetics"
  | "senior"
  | "care";

export type SiteNeed = "sauna" | "plunge" | "cryo" | "hbot" | "ledBed" | "handheld" | "plug";

export type Combo = {
  /** URL-safe id, also used as the enquiry package id */
  id: string;
  /** Sheet code, e.g. "C01" */
  code: string;
  name: string;
  family: ComboFamily;
  solution: SolutionId;
  /** Primary kind of space (enquiry form groups by this) */
  segment: ComboSegment;
  /** Other kinds of space the combo also suits; it shows under these filters too */
  alsoFor?: ComboSegment[];
  audience: string;
  tier: ComboTier;
  /** [product short name, quantity] */
  items: [ComboProductName, number][];
  pitch: string;
  usage: string;
  needs: SiteNeed[];
  acquisition: "Buy" | "Rent";
};

const allComboSegments: { id: ComboSegment; label: string }[] = [
  { id: "gyms", label: "Gyms & fitness" },
  { id: "spas", label: "Spas & hotels" },
  { id: "longevity", label: "Longevity centres" },
  { id: "residential", label: "Residential" },
  { id: "corporate", label: "Corporate" },
  { id: "teams", label: "Sports teams" },
  { id: "rehab", label: "Physio & rehab" },
  { id: "aesthetics", label: "Aesthetics" },
  { id: "senior", label: "Senior living" },
  { id: "care", label: "Hospitals & homecare" },
];

const allComboTiers: ComboTier[] = ["Essentials", "Signature", "Elite"];

export const siteNeedLabels: Record<SiteNeed, string> = {
  sauna: "Sauna: dedicated power point and a ventilated room",
  plunge: "Plunge: water fill and drain",
  cryo: "Cryo: trained operator, power and ventilation",
  hbot: "Hyperbaric chamber: trained operator, safety protocol and regulatory check",
  ledBed: "LED bed: clear floor space",
  handheld: "Handheld laser / TENS devices: regulatory check and trained use",
  plug: "Plug-and-play on a standard power point",
};

export const comboSafetyNote =
  "Some modalities aren't suitable for everyone. We share user-screening guidance during consultation. Site needs are indicative and confirmed against supplier specs.";

/* ------------------------------------------------------------------ */
/* Combos                                                              */
/* ------------------------------------------------------------------ */

/** Every combo, including archived ones (kept so they can come back). The site uses `combos`. */
export const allCombos: Combo[] = [
  {
    id: "revive-contrast-corner",
    code: "C01",
    name: "Revive Contrast Corner",
    family: "Revive",
    solution: "recover",
    segment: "gyms",
    audience: "Gyms & fitness studios",
    tier: "Essentials",
    items: [["Halo 1", 1], ["Arctic Flex", 1], ["PulseWave Go", 4]],
    pitch: "The smallest complete recovery zone: heat, cold and compression in one corner.",
    usage: "Heat, then cold, then compression: a 45-minute member circuit.",
    needs: ["sauna"],
    acquisition: "Buy",
  },
  {
    id: "revive-recovery-lab",
    code: "C02",
    name: "Revive Recovery Lab",
    family: "Revive",
    solution: "recover",
    segment: "gyms",
    audience: "Gyms & fitness studios",
    tier: "Signature",
    items: [["Halo 2", 1], ["Arctic Tub", 1], ["PulseWave Go", 4], ["Luma Go 1500", 1], ["Serene Mid", 1]],
    pitch: "The combo most gyms should buy: a real contrast-therapy lab you can sell as a paid add-on membership.",
    usage: "Heat 20 min, cold 3 min, a light session and compression, with the massage chair as the cool-down.",
    needs: ["sauna", "plunge"],
    acquisition: "Buy",
  },
  {
    id: "revive-athlete-performance-hub",
    code: "C03",
    name: "Revive Athlete Performance Hub",
    family: "Revive",
    solution: "recover",
    segment: "gyms",
    audience: "Gyms & performance clubs",
    tier: "Elite",
    items: [
      ["Halo 3", 1],
      ["Arctic Tub", 1],
      ["Luma Stand Pro", 1],
      ["Serene Elite", 1],
      ["PulseWave Max", 4],
      ["Aurora Wrap", 1],
      ["Thrum Pro", 2],
    ],
    pitch: "Flagship for premium gyms: pro-grade compression, red-light recovery and percussion guns for trainers, all in one room.",
    usage: "Group heat and cold circuits, pro compression after training, and trainers using the guns for on-floor recovery.",
    needs: ["sauna", "plunge"],
    acquisition: "Buy",
  },
  {
    id: "revive-spa-welcome-ritual",
    code: "C04",
    name: "Revive Spa Welcome Ritual",
    family: "Revive",
    solution: "recover",
    segment: "spas",
    audience: "Spas & hotel wellness",
    tier: "Essentials",
    items: [["Halo 2", 1], ["Serene Lounge Lite", 1], ["Luma Mask Duo", 1]],
    pitch: "The three things spa guests book most: sauna, massage chair and a facial light session. A low-capex start to a hotel wellness corner.",
    usage: "Sauna, then massage chair, then a face and neck LED mask as a guest ritual.",
    needs: ["sauna"],
    acquisition: "Buy",
  },
  {
    id: "revive-spa-serenity-suite",
    code: "C05",
    name: "Revive Spa Serenity Suite",
    family: "Revive",
    solution: "recover",
    segment: "spas",
    audience: "Spas & hotel wellness",
    tier: "Signature",
    items: [["Halo 3", 1], ["Serene 360 Swivel", 1], ["Arctic Tub", 1], ["Aurora Wrap", 1], ["Luma Mask Duo", 1]],
    pitch: "A hybrid group sauna for couples and groups, a plunge for contrast and a red-light wrap for private rooms.",
    usage: "Group sauna and plunge, then the wrap and chair in a private room.",
    needs: ["sauna", "plunge"],
    acquisition: "Buy",
  },
  {
    id: "revive-spa-grand-sanctuary",
    code: "C06",
    name: "Revive Spa Grand Sanctuary",
    family: "Revive",
    solution: "recover",
    segment: "spas",
    audience: "Resort & 5-star hotel spas",
    tier: "Elite",
    items: [
      ["Halo 3", 1],
      ["Arctic Tub", 1],
      ["Luma Cocoon", 1],
      ["Serene Elite", 1],
      ["Serene 360 Swivel", 1],
      ["PulseWave Max", 2],
      ["Aurora Wrap", 1],
    ],
    pitch: "A full wellness floor for luxury properties: heat, cold, full-body light, two chair experiences and compression.",
    usage: "A signature guest journey: sauna, plunge, light cocoon, then chair rest with compression.",
    needs: ["sauna", "plunge", "ledBed"],
    acquisition: "Buy",
  },
  {
    id: "revive-longevity-starter-lab",
    code: "C07",
    name: "Revive Longevity Starter Lab",
    family: "Revive",
    solution: "recover",
    segment: "longevity",
    audience: "Longevity & wellness centres",
    tier: "Essentials",
    items: [["Halo 2", 1], ["Arctic Ring", 1], ["Luma Stand Pro", 1]],
    pitch: "An entry point to longevity: heat, cold and light, the three pillars most longevity programmes are built on.",
    usage: "A weekly heat, cold and light routine sold as a membership.",
    needs: ["sauna", "plunge"],
    acquisition: "Buy",
  },
  {
    id: "revive-longevity-core-protocol",
    code: "C08",
    name: "Revive Longevity Core Protocol",
    family: "Revive",
    solution: "recover",
    segment: "longevity",
    audience: "Longevity & wellness centres",
    tier: "Signature",
    items: [["Halo 3", 1], ["Arctic Tub", 1], ["Luma Cocoon", 1], ["Oxa Cube Solo", 1], ["Aurora Wrap", 1]],
    pitch: "Heat, cold, full-body light and hyperbaric oxygen, plus a red-light wrap: the core of a premium longevity centre.",
    usage: "A four-pillar routine of heat, cold, light and oxygen, with the red-light wrap for rest sessions.",
    needs: ["sauna", "plunge", "hbot", "ledBed"],
    acquisition: "Buy",
  },
  {
    id: "revive-longevity-elite-institute",
    code: "C09",
    name: "Revive Longevity Elite Institute",
    family: "Revive",
    solution: "recover",
    segment: "longevity",
    audience: "Longevity & wellness centres",
    tier: "Elite",
    items: [
      ["Halo 3", 1],
      ["Arctic Tub", 1],
      ["Arctic Cube", 1],
      ["Luma Cocoon Pro", 1],
      ["Oxa Cube Duo", 1],
      ["Serene Elite", 1],
      ["PulseWave Max", 4],
      ["Aurora Wrap", 1],
    ],
    pitch: "The full institute: every pillar, including cryo and a double hyperbaric chamber. Positions the centre as a destination.",
    usage: "A full-day longevity programme across heat, cold, cryo, light, oxygen and recovery.",
    needs: ["sauna", "plunge", "cryo", "hbot", "ledBed"],
    acquisition: "Buy",
  },
  {
    id: "revive-home-heat-chill",
    code: "C10",
    name: "Revive Home Heat & Chill",
    family: "Revive",
    solution: "recover",
    segment: "residential",
    audience: "Residential wellness",
    tier: "Essentials",
    items: [["Halo 1", 1], ["Arctic Flex", 1], ["PulseWave Go", 2]],
    pitch: "A home sauna with a compact foldable plunge and two sets of compression boots for the household.",
    usage: "An evening routine: sauna, cold dip, compression.",
    needs: ["sauna"],
    acquisition: "Buy",
  },
  {
    id: "revive-villa-wellness-studio",
    code: "C11",
    name: "Revive Villa Wellness Studio",
    family: "Revive",
    solution: "recover",
    segment: "residential",
    audience: "Residential wellness",
    tier: "Signature",
    items: [["Halo 2", 1], ["Arctic Ring", 1], ["Serene Lounge Lite", 1], ["PulseWave Go", 2], ["Luma Beam Quad", 1]],
    pitch: "A private wellness room for villas and premium apartments: a sauna for two, plunge, lounge chair and a handheld device.",
    usage: "A weekend wellness routine for a couple or family.",
    needs: ["sauna", "plunge", "handheld"],
    acquisition: "Buy",
  },
  {
    id: "revive-private-wellness-residence",
    code: "C12",
    name: "Revive Private Wellness Residence",
    family: "Revive",
    solution: "recover",
    segment: "residential",
    audience: "Residential wellness",
    tier: "Elite",
    items: [
      ["Halo 2", 1],
      ["Arctic Tub", 1],
      ["Luma Go 1500", 1],
      ["Serene Elite", 1],
      ["PulseWave Go", 2],
      ["Aurora Wrap", 1],
      ["Thrum Pro", 1],
    ],
    pitch: "A full home wellness suite: heat, cold, light, an elite chair, compression, a red-light wrap and a massage gun.",
    usage: "A private mini-spa at home.",
    needs: ["sauna", "plunge"],
    acquisition: "Buy",
  },
  {
    id: "rebound-start",
    code: "C13",
    name: "Rebound Start",
    family: "Rebound",
    solution: "rehabilitate",
    segment: "rehab",
    audience: "Physio & chiropractic centres",
    tier: "Essentials",
    items: [["PulseWave Max", 1], ["Frostfire Pad", 1], ["Thrum Deep", 1]],
    pitch: "Add-on recovery tools for a physio practice: compression, cold/heat and a deep percussion gun. Pairs with traction tables later.",
    usage: "Cold/heat pad, then compression, then gun work as part of a session.",
    needs: [],
    acquisition: "Buy",
  },
  {
    id: "rebound-plus",
    code: "C14",
    name: "Rebound Plus",
    family: "Rebound",
    solution: "rehabilitate",
    segment: "rehab",
    audience: "Physio & chiropractic centres",
    tier: "Signature",
    items: [["PulseWave Max", 1], ["Frostfire Pad", 1], ["Luma Go 1500", 1], ["Aurora Wrap", 1], ["Thrum Pro", 1]],
    pitch: "Adds a portable red-light stand and a red-light wrap for practices that want to offer light sessions next to manual work.",
    usage: "Light, then cold/heat, then compression, finished with the gun.",
    needs: [],
    acquisition: "Buy",
  },
  {
    id: "rebound-pro",
    code: "C15",
    name: "Rebound Pro",
    family: "Rebound",
    solution: "rehabilitate",
    segment: "rehab",
    audience: "Multi-room physio & rehab centres",
    tier: "Elite",
    items: [
      ["Luma Go 1500", 1],
      ["PulseWave Max", 1],
      ["Frostfire Pad", 1],
      ["Aurora Wrap", 1],
      ["Ember Wrap", 1],
      ["Luma Beam Wand", 1],
      ["Thrum Pro", 1],
      ["Luma Go 1000", 1],
    ],
    pitch: "Eight modalities for a multi-room centre, so every room can run a different routine.",
    usage: "Room-by-room routines across light, cold/heat, compression and percussion.",
    needs: ["handheld"],
    acquisition: "Buy",
  },
  {
    id: "rebound-ortho-rehab-starter",
    code: "C16",
    name: "Rebound Ortho Rehab Starter",
    family: "Rebound",
    solution: "rehabilitate",
    segment: "rehab",
    audience: "Orthopaedic rehab centres",
    tier: "Essentials",
    items: [["Frostfire Pad", 1], ["PulseWave Go", 1], ["Luma Beam Quad", 1]],
    pitch: "A low-cost starter for orthopaedic rehab centres: a cold/heat pad, compression and a handheld device.",
    usage: "Cold/heat, compression and the handheld device on the target area after a session.",
    needs: ["handheld"],
    acquisition: "Buy",
  },
  {
    id: "rebound-sports-rapid-care",
    code: "C17",
    name: "Rebound Sports Injury Rapid Care",
    family: "Rebound",
    solution: "rehabilitate",
    segment: "rehab",
    audience: "Sports medicine clinics",
    tier: "Signature",
    items: [["Frostfire Pad", 2], ["PulseWave Max", 1], ["Arctic Flex", 1], ["Luma Beam Wand", 1], ["Thrum Deep", 1]],
    pitch: "A fast-recovery set for sports clinics: two cold/heat pads, pro compression, a foldable ice bath and a deep gun.",
    usage: "Ice bath and pads after sessions, then compression, the handheld device and gun work.",
    needs: ["handheld"],
    acquisition: "Buy",
  },
  {
    id: "glow-bar-starter",
    code: "C18",
    name: "Glow Bar Starter",
    family: "Glow",
    solution: "recover",
    segment: "aesthetics",
    audience: "Aesthetic clinics & salons",
    tier: "Essentials",
    items: [["Luma Mask Duo", 2], ["Luma Go 500", 1]],
    pitch: "Two LED face and neck masks and a focus lamp for a light-therapy facial menu. The smallest way to add a glow bar.",
    usage: "Face and neck mask sessions, with the focus lamp for targeted areas.",
    needs: ["plug"],
    acquisition: "Buy",
  },
  {
    id: "glow-studio-pro",
    code: "C19",
    name: "Glow Studio Pro",
    family: "Glow",
    solution: "recover",
    segment: "aesthetics",
    audience: "Aesthetic clinics & salons",
    tier: "Signature",
    items: [["Luma Mask Duo", 2], ["Luma Go 1000", 1], ["Luma Beam Crown", 1], ["Luma Go 1500", 1]],
    pitch: "A five-device set for a dedicated light-therapy room: masks, two portable red-light stands and a cap.",
    usage: "Face, scalp and body-zone light sessions run back to back.",
    needs: ["handheld"],
    acquisition: "Buy",
  },
  {
    id: "evergreen-comfort",
    code: "C20",
    name: "Evergreen Comfort",
    family: "Evergreen",
    solution: "agewell",
    segment: "senior",
    audience: "Senior living centres",
    tier: "Essentials",
    items: [["Serene Lounge Lite", 1], ["PulseWave Go", 1], ["Frostfire Pad", 1]],
    pitch: "A comfort corner for a senior living common room: massage chair, gentle compression and a cold/heat pad.",
    usage: "Supervised relaxation sessions in the common area.",
    needs: [],
    acquisition: "Buy",
  },
  {
    id: "evergreen-care",
    code: "C21",
    name: "Evergreen Care",
    family: "Evergreen",
    solution: "agewell",
    segment: "senior",
    audience: "Senior living centres",
    tier: "Signature",
    items: [["Serene 360 Swivel", 1], ["PulseWave Max", 1], ["Ember Wrap", 1], ["Frostfire Pad", 1], ["Luma Beam Quad", 1]],
    pitch: "A care set for assisted living: massage chair, pro compression, a warm infrared blanket, pad and handheld device.",
    usage: "A staff-supervised circulation and comfort programme.",
    needs: ["handheld"],
    acquisition: "Buy",
  },
  {
    id: "evergreen-residence",
    code: "C22",
    name: "Evergreen Residence",
    family: "Evergreen",
    solution: "agewell",
    segment: "senior",
    audience: "Premium senior residences",
    tier: "Elite",
    items: [
      ["Serene Elite", 1],
      ["Serene 360 Swivel", 1],
      ["PulseWave Go", 8],
      ["Ember Wrap", 1],
      ["Aurora Wrap", 1],
      ["Frostfire Pad", 1],
      ["Luma Go 1500", 1],
    ],
    pitch: "A full wellness floor for premium residences: two chairs, eight compression sets, both blankets, a pad and a portable light stand.",
    usage: "Scheduled group sessions across the week.",
    needs: [],
    acquisition: "Buy",
  },
  {
    id: "revive-desk-reset-zone",
    code: "C23",
    name: "Revive Desk Reset Zone",
    family: "Revive",
    solution: "recover",
    segment: "corporate",
    audience: "Corporate offices & co-working",
    tier: "Essentials",
    items: [["Serene Lounge Lite", 1], ["PulseWave Go", 1], ["Thrum Lite", 1]],
    pitch: "A small employee wellness corner for desk teams: chair, compression boots and a massage gun.",
    usage: "10-minute break resets for staff.",
    needs: [],
    acquisition: "Buy",
  },
  {
    id: "revive-executive-recharge-lounge",
    code: "C24",
    name: "Revive Executive Recharge Lounge",
    family: "Revive",
    solution: "recover",
    segment: "corporate",
    audience: "Corporate HQs & leadership lounges",
    tier: "Signature",
    items: [["Serene Elite", 1], ["Serene 360 Swivel", 1], ["PulseWave Go", 2], ["Ember Wrap", 1], ["Thrum Pro", 1]],
    pitch: "A premium lounge for leadership floors: elite chair, swivel lounge chair, compression, a warm blanket and a gun.",
    usage: "An executive recharge between meetings.",
    needs: [],
    acquisition: "Buy",
  },
  {
    id: "revive-academy-recovery-room",
    code: "C25",
    name: "Revive Academy Recovery Room",
    family: "Revive",
    solution: "recover",
    segment: "teams",
    audience: "Sports academies & college teams",
    tier: "Signature",
    items: [["Arctic Tub", 1], ["PulseWave Max", 6], ["Frostfire Pad", 4], ["Thrum Pro", 4], ["Aurora Wrap", 1]],
    pitch: "A team recovery room built for squads: ice bath, six eight-chamber compression sets, four pads, four guns and a red-light wrap.",
    usage: "A post-training squad rotation across stations.",
    needs: ["plunge"],
    acquisition: "Buy",
  },
  {
    id: "revive-pro-team-performance-suite",
    code: "C26",
    name: "Revive Pro Team Performance Suite",
    family: "Revive",
    solution: "recover",
    segment: "teams",
    audience: "Professional clubs & franchises",
    tier: "Elite",
    items: [
      ["Halo 3", 1],
      ["Arctic Tub", 1],
      ["Arctic Cube", 1],
      ["PulseWave Max", 8],
      ["Frostfire Pad", 4],
      ["Thrum Pro", 4],
      ["Aurora Wrap", 2],
      ["Luma Beam Wand", 2],
    ],
    pitch: "The elite club suite: group sauna, ice bath, cryo, eight eight-chamber compression sets, pads, guns, wraps and wands.",
    usage: "Matchday and training-day recovery for a full squad.",
    needs: ["sauna", "plunge", "cryo", "handheld"],
    acquisition: "Buy",
  },
  {
    id: "vital-home",
    code: "C27",
    name: "Vital Home",
    family: "Vital",
    solution: "livewell",
    segment: "care",
    audience: "Homecare & short-stay rental",
    tier: "Essentials",
    items: [["PulseWave Go", 1], ["Frostfire Pad", 1], ["Thrum Lite", 1]],
    pitch: "A monthly rental kit for recovery at home: compression, a cold/heat pad and a gun.",
    usage: "Self-use recovery at home, guided by your care team.",
    needs: [],
    acquisition: "Rent",
  },
  {
    id: "vital-clinic",
    code: "C28",
    name: "Vital Clinic",
    family: "Vital",
    solution: "livewell",
    segment: "care",
    audience: "Clinics & day-care centres",
    tier: "Signature",
    items: [["PulseWave Max", 1], ["Frostfire Pad", 1], ["Ember Wrap", 1], ["Luma Beam Quad", 1], ["Thrum Pro", 1]],
    pitch: "A rental kit for clinics that want recovery tools without capex: eight-chamber compression, pad, warm blanket, handheld device and gun.",
    usage: "Clinic-run sessions for clients.",
    needs: ["handheld"],
    acquisition: "Rent",
  },
  {
    id: "vital-ward",
    code: "C29",
    name: "Vital Ward",
    family: "Vital",
    solution: "livewell",
    segment: "care",
    audience: "Hospitals & nursing wards",
    tier: "Elite",
    items: [
      ["PulseWave Max", 1],
      ["Frostfire Pad", 1],
      ["Ember Wrap", 1],
      ["Luma Beam Quad", 1],
      ["Thrum Pro", 1],
      ["Aurora Wrap", 1],
      ["Luma Go 1500", 1],
    ],
    pitch: "A ward-level rental package of seven devices for hospitals that need a flexible, no-capex programme.",
    usage: "Ward-round sessions delivered by nursing or physio staff.",
    needs: ["handheld"],
    acquisition: "Rent",
  },
  {
    id: "vital-recovery-home",
    code: "C30",
    name: "Vital Post-Op Home",
    family: "Vital",
    solution: "livewell",
    segment: "care",
    audience: "Homecare recovery",
    tier: "Signature",
    items: [["PulseWave Go", 1], ["Frostfire Pad", 1], ["Ember Wrap", 1], ["Thrum Lite", 1]],
    pitch: "A four-device rental kit for recovery at home: compression, a pad, a warm blanket and a gun.",
    usage: "Guided home recovery over the first few weeks.",
    needs: [],
    acquisition: "Rent",
  },
  /* November 2026 rebuild: the client's nine combo recipes, live products only (C31–C39). */
  {
    id: "revive-contrast-starter",
    code: "C31",
    name: "Revive Contrast Starter",
    family: "Revive",
    solution: "recover",
    segment: "residential",
    alsoFor: ["gyms"],
    audience: "Homes & small studios",
    tier: "Essentials",
    items: [["Halo 1A", 1], ["Arctic Flex", 1], ["PulseWave Go", 2]],
    pitch: "The smallest complete recovery set: a one-person sauna, a foldable cold plunge and two pairs of compression boots.",
    usage: "Heat, then cold, then compression: a 45-minute routine at home or in a small studio.",
    needs: ["sauna", "plunge"],
    acquisition: "Buy",
  },
  {
    id: "revive-recovery-lounge",
    code: "C32",
    name: "Revive Recovery Lounge",
    family: "Revive",
    solution: "recover",
    segment: "gyms",
    alsoFor: ["teams"],
    audience: "Gyms & fitness studios",
    tier: "Signature",
    items: [["Halo 2", 1], ["Arctic Tub", 1], ["PulseWave Go", 4], ["Serene Mid", 1]],
    pitch: "The combo most gyms should start with: heat, cold and compression, with a massage chair to finish. Easy to sell as a paid recovery add-on.",
    usage: "Sauna 20 min, cold plunge 3 min, compression, then the massage chair as the cool-down.",
    needs: ["sauna", "plunge"],
    acquisition: "Buy",
  },
  {
    id: "revive-longevity-trio",
    code: "C33",
    name: "Revive Longevity Trio",
    family: "Revive",
    solution: "recover",
    segment: "longevity",
    alsoFor: ["spas", "residential"],
    audience: "Longevity & wellness centres",
    tier: "Essentials",
    items: [["Halo 2A", 1], ["Arctic Ring", 1], ["Luma Stand Pro", 1]],
    pitch: "An entry point to longevity: heat, cold and full-body light, the three pillars most longevity programmes are built on.",
    usage: "A weekly heat, cold and light routine sold as a membership.",
    needs: ["sauna", "plunge"],
    acquisition: "Buy",
  },
  {
    id: "revive-performance-circuit",
    code: "C34",
    name: "Revive Performance Circuit",
    family: "Revive",
    solution: "recover",
    segment: "teams",
    alsoFor: ["gyms"],
    audience: "Sports teams & performance clubs",
    tier: "Signature",
    items: [["Halo 3", 1], ["Arctic Octa", 1], ["Luma Go 1500", 1], ["PulseWave Max", 4]],
    pitch: "A recovery circuit built for groups: a three-person sauna, a group cold plunge, a red-light stand and four eight-chamber compression sets.",
    usage: "Small groups rotate through heat, cold, light and compression after training.",
    needs: ["sauna", "plunge"],
    acquisition: "Buy",
  },
  {
    id: "revive-longevity-four-pillars",
    code: "C35",
    name: "Revive Longevity Four Pillars",
    family: "Revive",
    solution: "recover",
    segment: "longevity",
    audience: "Longevity & wellness centres",
    tier: "Signature",
    items: [["Halo 2B", 1], ["Arctic Steel", 1], ["Luma Cocoon", 1], ["Oxa Cube Solo", 1]],
    pitch: "Heat, cold, full-body light and hyperbaric oxygen: the core of a premium longevity centre.",
    usage: "A four-pillar routine of sauna, cold plunge, light bed and oxygen chamber.",
    needs: ["sauna", "plunge", "hbot", "ledBed"],
    acquisition: "Buy",
  },
  {
    id: "glow-spa-ritual",
    code: "C36",
    name: "Glow Spa Ritual",
    family: "Glow",
    solution: "recover",
    segment: "spas",
    alsoFor: ["aesthetics"],
    audience: "Spas & hotels",
    tier: "Signature",
    items: [["Serene 360 Swivel", 1], ["Luma Mask Duo", 2], ["Luma Go 1000", 1]],
    pitch: "A calm add-on for any spa menu: a lounge massage chair, LED face masks and a red-light stand, with no plumbing or building work.",
    usage: "Guests relax in the chair under the red-light stand while wearing an LED mask.",
    needs: ["plug"],
    acquisition: "Buy",
  },
  {
    id: "glow-express-bar",
    code: "C37",
    name: "Glow Express Bar",
    family: "Glow",
    solution: "recover",
    segment: "aesthetics",
    alsoFor: ["spas"],
    audience: "Aesthetic clinics & salons",
    tier: "Essentials",
    items: [["Luma Mask Duo", 2], ["Thrum Mini", 1], ["Thrum Mini Sonic", 1]],
    pitch: "The quickest add-on for a salon or clinic: two LED face masks and two compact massage guns, all plug-and-play.",
    usage: "Short express sessions between appointments: a mask session with a quick neck and shoulder massage.",
    needs: ["plug"],
    acquisition: "Buy",
  },
  {
    id: "revive-longevity-institute",
    code: "C38",
    name: "Revive Longevity Institute",
    family: "Revive",
    solution: "recover",
    segment: "longevity",
    alsoFor: ["spas"],
    audience: "Longevity centres & destination wellness",
    tier: "Elite",
    items: [["Halo 4A", 1], ["Arctic Cube", 1], ["Oxa Cube Duo", 1], ["Serene Elite", 1], ["Luma Cocoon Pro", 1]],
    pitch: "The flagship: a four-person sauna, a cryotherapy chamber, a two-person oxygen chamber, a premium massage chair and a full-body light bed.",
    usage: "A full-day programme across group heat, cryo, oxygen, light and massage.",
    needs: ["sauna", "cryo", "hbot", "ledBed"],
    acquisition: "Buy",
  },
  {
    id: "revive-workplace-reset",
    code: "C39",
    name: "Revive Workplace Reset",
    family: "Revive",
    solution: "recover",
    segment: "corporate",
    alsoFor: ["residential"],
    audience: "Corporate offices",
    tier: "Essentials",
    items: [["Luma Stand Pro", 1], ["Serene Lounge Lite", 1], ["PulseWave Recover", 1]],
    pitch: "A compact recharge corner for the office: a light stand, a small massage armchair and compression, all on a standard power point.",
    usage: "15-minute breaks: sit in the chair with compression boots on, in front of the light stand.",
    needs: ["plug"],
    acquisition: "Buy",
  },
];

export type ComboId = string;

/**
 * Combos taken off the site. C01–C30 were all archived in November 2026 (first 30 → 9, then the
 * remaining 9 replaced by the client's nine recipes, C31–C39). They stay in allCombos so they can
 * come back by deleting the id here. Combos have no pages of their own,
 * so no redirects are needed; an enquiry for an archived combo becomes a general combo enquiry.
 */
export const archivedComboIds: ReadonlySet<ComboId> = new Set([
  "revive-contrast-corner", // C01
  "revive-athlete-performance-hub", // C03
  "revive-spa-welcome-ritual", // C04
  "revive-spa-grand-sanctuary", // C06
  "revive-longevity-starter-lab", // C07
  "revive-longevity-elite-institute", // C09
  "revive-villa-wellness-studio", // C11
  "revive-private-wellness-residence", // C12
  "rebound-start", // C13
  "rebound-pro", // C15
  "rebound-ortho-rehab-starter", // C16
  "rebound-sports-rapid-care", // C17
  "glow-studio-pro", // C19
  "evergreen-comfort", // C20
  "evergreen-residence", // C22
  "revive-desk-reset-zone", // C23
  "revive-pro-team-performance-suite", // C26
  "vital-home", // C27
  "vital-clinic", // C28
  "vital-ward", // C29
  "vital-recovery-home", // C30
  // Round 2 (23 Nov 2026): replaced by C31–C39.
  "revive-recovery-lab", // C02
  "revive-spa-serenity-suite", // C05
  "revive-longevity-core-protocol", // C08
  "revive-home-heat-chill", // C10
  "rebound-plus", // C14
  "glow-bar-starter", // C18
  "evergreen-care", // C21
  "revive-executive-recharge-lounge", // C24
  "revive-academy-recovery-room", // C25
]);

/** The combos shown on the site. */
export const combos: Combo[] = allCombos.filter((c) => !archivedComboIds.has(c.id));

/** Kinds of space and tiers that have at least one live combo (filters, enquiry form, stats). */
export const comboSegments = allComboSegments.filter((seg) => combos.some((c) => comboFitsSegment(c, seg.id)));
export const comboTiers = allComboTiers.filter((t) => combos.some((c) => c.tier === t));

/** Shown on the home page, in order. The `featured` one gets the Recommended badge. */
export const homeComboIds = ["revive-recovery-lounge", "revive-longevity-four-pillars", "revive-longevity-institute"];
export const featuredComboId = "revive-recovery-lounge";

/** True when a combo suits a kind of space, as its main space or one of its others. */
export function comboFitsSegment(c: Combo, seg: ComboSegment) {
  return c.segment === seg || (c.alsoFor?.includes(seg) ?? false);
}

/** A live combo by id; archived combos return undefined. */
export const comboById = (id: ComboId) => combos.find((c) => c.id === id);
export const comboUnits = (c: Combo) => c.items.reduce((n, [, qty]) => n + qty, 0);
