/**
 * GreenPulse Wellness — home page content.
 *
 * Every word, link and media slot on the home page lives here.
 * Media: each slot renders a labelled placeholder frame until you set `src`
 * (and `poster` for videos). Slot ids match MEDIA_NEEDED.md.
 *
 * Copy rule: wellness language only ("supports recovery") — never medical or
 * treatment claims.
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type MediaSlot = {
  /** Unique id — matches MEDIA_NEEDED.md */
  id: string;
  kind: "image" | "video";
  /** Shown on the placeholder frame until `src` is set */
  label: string;
  /** Recommended source aspect ratio, e.g. "16:9" */
  aspect: string;
  alt: string;
  /** e.g. "/media/hero/hero-loop.mp4" — leave undefined to show the placeholder */
  src?: string;
  /** Video only: first-frame still, e.g. "/media/hero/hero-poster.jpg" */
  poster?: string;
  /** Video only: target loop length */
  duration?: string;
};

export type SolutionId = "recover" | "agewell" | "livewell" | "rehabilitate";

export type Solution = {
  id: SolutionId;
  name: string;
  audience: string;
  /** Bento tile size, largest first */
  priority: 1 | 2 | 3 | 4;
  image: MediaSlot;
  hoverVideo: MediaSlot;
  url: string;
};

export type Tier = "Essential" | "Pro" | "Signature";

export type ProductId = string;

export type ProductModality = "heat" | "cold" | "light" | "air" | "relax" | "mobility";

export type ProductCategory =
  | "Heat & Thermal Therapy"
  | "Cold & Cryo Therapy"
  | "Light & Photobiomodulation"
  | "Oxygen & Hyperbaric (Air)"
  | "Active Recovery & Massage (Relax)"
  | "Mobility & Assistive Technology"
  | "Wellness & Recovery Technology"
  | "Rehabilitation & Physical Therapy";

export type Product = {
  id: ProductId;
  name: string;
  category: ProductCategory;
  modality: ProductModality;
  subCategory?: string;
  brand?: string;
  description: string;
  url: string;
  tiers: Tier[];
  /** 2–3 short spec tags, rendered in mono caps */
  specs: string[];
  image: MediaSlot;
  /** Extra product shots (managed in Sanity) */
  gallery?: MediaSlot[];
};

export type SpotlightItem = {
  productId: ProductId;
  name: string;
  line: string;
  benefits: [string, string, string];
  media: MediaSlot;
};

export type BusinessType =
  | "Wellness/Longevity Centre"
  | "Hotel Spa"
  | "Gym/Sports Centre"
  | "Physio/Chiro Clinic"
  | "Senior Living"
  | "Hospital/Clinic"
  | "Homecare"
  | "Individual";

export type Audience = {
  id: string;
  name: string;
  /** Preselects this business type when the card's CTA is used */
  businessType: BusinessType;
  cta: { label: string; kind: "form" | "rental" };
  image: MediaSlot;
};

export type Step = { number: string; title: string; line: string };


/* ------------------------------------------------------------------ */
/* Brand & contact                                                     */
/* ------------------------------------------------------------------ */

export const brand = {
  name: "GreenPulse Wellness",
  tagline: "Purpose-led Wellness Tech & Products",
  logo: "/logo-horizontal.png",
};

export const contact = {
  /** wa.me format: country code + number, digits only */
  whatsappNumber: "917550022504",
  
  phone: "+91 75500 22504",
  phoneRaw: "+917550022504",
  email: "welcome@greenpulsewellness.com", // TODO: placeholder — confirm
  address: "TODO: Studio address, City, State, PIN", // TODO: placeholder
  instagram: "https://www.instagram.com/greenpulse.wellness",
  linkedin: "https://www.linkedin.com/in/arsheenbukhari/",
  floatingMessage: "Hi GreenPulse Wellness, I'd like to know more.",
  rentalMessage:
    "Hi GreenPulse Wellness, I'd like to enquire about equipment rental for a hospital / homecare setting.",
};

/* ------------------------------------------------------------------ */
/* 1. Nav                                                              */
/* ------------------------------------------------------------------ */

export const nav = {
  links: [
    { label: "Recover & Restore", href: "#recover", solutionId: "recover" },
    { label: "AgeWell", href: "#agewell", solutionId: "agewell" },
    { label: "Rehabilitate", href: "#rehabilitate", solutionId: "rehabilitate" },
    { label: "Live Well", href: "#livewell", solutionId: "livewell" },
  ] satisfies { label: string; href: string; solutionId: SolutionId }[],
  cta: { label: "Book a Demo", href: "/contact" },
};

/* ------------------------------------------------------------------ */
/* 2. Hero                                                             */
/* ------------------------------------------------------------------ */

export const hero = {
  /** Fixed, visually hidden page heading (the on-screen word rotates and is decorative). */
  seoHeading:
    "GreenPulse Wellness: commercial wellness, recovery and rehabilitation equipment in India, supplied, installed and serviced",
  primaryCta: { label: "Explore Equipment", href: "#equipment" },
  secondaryCta: { label: "Book a Demo", href: "/contact" },
};

/* ------------------------------------------------------------------ */
/* 3. Solutions bento                                                  */
/* ------------------------------------------------------------------ */

export const solutionsSection = {
  eyebrow: "What we do",
  title: "One partner for every recovery space, from floor plan to first session.",
  line: "GreenPulse designs, equips and launches recovery and wellness spaces. We plan the layout, choose the right products from one catalogue, install them and train your team.",
  proof: [
    { title: "Designed first", line: "A layout for your space, planned before you build." },
    { title: "Installed & commissioned", line: "On-site assembly, electrical safety checks and team training." },
    { title: "Launch support", line: "Session menu, opening content and a check-in after you open." },
    { title: "One point of contact", line: "One team from first conversation to opening day." },
  ],
  suitesLabel: "Four suites",
  /** Highlights follow the product order: Relax, Heat, Light, Cold */
  suites: {
    recover: {
      summary: "Contrast therapy, infrared heat and cold immersion for busy recovery floors.",
      highlights: ["Infrared saunas", "Cold plunges", "Compression"],
    },
    agewell: {
      summary: "Mobility, comfort and longevity equipment for senior living residences.",
      highlights: ["Standing chairs", "Massage chairs", "Light devices"],
    },
    rehabilitate: {
      summary: "Drop tables, decompression loungers and recovery tools for physio and chiro practices.",
      highlights: ["Chiropractic tables", "Spinal decompression", "Percussion"],
    },
    livewell: {
      summary: "Recovery chairs, cold therapy and flexible rentals for hospitals, clinics and homecare.",
      highlights: ["Zero-gravity chairs", "Cold therapy", "Monthly rentals"],
    },
  } satisfies Record<SolutionId, { summary: string; highlights: string[] }>,
};

export type BentoSlideTile = {
  id: string;
  src: string;
  alt: string;
  span: "left-top" | "left-bottom" | "center-top" | "right-top-wide" | "center-bottom-wide" | "right-bottom";
  fit?: "cover" | "contain";
};

export type BentoSlide = {
  id: SolutionId | string;
  name: string;
  audience: string;
  url: string;
  tiles: BentoSlideTile[];
};

export const bentoSlides: BentoSlide[] = [
  {
    id: "heat",
    name: "Heat Therapy",
    audience: "Full-spectrum infrared saunas & thermal therapy",
    url: "/products?category=heat",
    tiles: [
      {
        id: "heat-1",
        src: "/home page/stack image/heat/1.webp",
        alt: "Heat therapy sanctuary - 1",
        span: "left-top",
        fit: "cover",
      },
      {
        id: "heat-2",
        src: "/home page/stack image/heat/2.webp",
        alt: "Heat therapy sanctuary - 2",
        span: "center-top",
        fit: "cover",
      },
      {
        id: "heat-3",
        src: "/home page/stack image/heat/3.webp",
        alt: "Heat therapy sanctuary - 3",
        span: "right-top-wide",
        fit: "cover",
      },
      {
        id: "heat-4",
        src: "/home page/stack image/heat/4.webp",
        alt: "Heat therapy sanctuary - 4",
        span: "left-bottom",
        fit: "cover",
      },
      {
        id: "heat-5",
        src: "/home page/stack image/heat/5.webp",
        alt: "Heat therapy sanctuary - 5",
        span: "center-bottom-wide",
        fit: "cover",
      },
      {
        id: "heat-6",
        src: "/home page/stack image/heat/6.webp",
        alt: "Heat therapy sanctuary - 6",
        span: "right-bottom",
        fit: "cover",
      },
    ],
  },
  {
    id: "agewell",
    name: "AgeWell",
    audience: "Senior living & mobility assist",
    url: "/solutions/agewell",
    tiles: [
      {
        id: "agewell-1",
        src: "/catalog-images/massage-chair-elite-white.jpg",
        alt: "Ergonomic assistive lounger in natural light",
        span: "left-top",
        fit: "cover",
      },
      {
        id: "agewell-2",
        src: "/Target client/audience-seniorliving.jpg",
        alt: "Senior living wellness residence suite",
        span: "center-top",
        fit: "cover",
      },
      {
        id: "agewell-3",
        src: "/recoverandrestore/agewell.webp",
        alt: "Senior living mobility and comfort sanctuary",
        span: "right-top-wide",
        fit: "cover",
      },
      {
        id: "agewell-4",
        src: "/wellness.webp",
        alt: "Restorative sensory wellness suite",
        span: "left-bottom",
        fit: "cover",
      },
      {
        id: "agewell-5",
        src: "/catalog-images/massage-chair-woodfinish-lion.jpg",
        alt: "Luxury wood finish assisted chair",
        span: "center-bottom-wide",
        fit: "cover",
      },
      {
        id: "agewell-6",
        src: "/longivity.webp",
        alt: "Longevity living room suite",
        span: "right-bottom",
        fit: "cover",
      },
    ],
  },
  {
    id: "rehabilitate",
    name: "Rehabilitate",
    audience: "Physio & chiropractic centres",
    url: "/solutions/rehabilitate",
    tiles: [
      {
        id: "rehab-1",
        src: "/Target client/audience-physio.jpg",
        alt: "Clinical physiotherapy treatment studio",
        span: "left-top",
        fit: "cover",
      },
      {
        id: "rehab-2",
        src: "/vitality.webp",
        alt: "Active vitality recovery room",
        span: "center-top",
        fit: "cover",
      },
      {
        id: "rehab-3",
        src: "/recoverandrestore/rehabilatemain.webp",
        alt: "Physiotherapy & chiropractic recovery suite",
        span: "right-top-wide",
        fit: "cover",
      },
      {
        id: "rehab-4",
        src: "/Target client/audience-gyms.jpg",
        alt: "Athletic active performance studio",
        span: "left-bottom",
        fit: "cover",
      },
      {
        id: "rehab-5",
        src: "/performance.webp",
        alt: "Bio-stacking conditioning room",
        span: "center-bottom-wide",
        fit: "cover",
      },
      {
        id: "rehab-6",
        src: "/sauna hero.jpg",
        alt: "Thermal rehabilitation sanctuary",
        span: "right-bottom",
        fit: "cover",
      },
    ],
  },
  {
    id: "livewell",
    name: "Live Well",
    audience: "Hospitals, clinics & homecare",
    url: "/solutions/live-well",
    tiles: [
      {
        id: "livewell-1",
        src: "/longivity.webp",
        alt: "Clinical longevity and wellness sanctuary",
        span: "left-top",
        fit: "cover",
      },
      {
        id: "livewell-2",
        src: "/Target client/audience-hospital.jpg",
        alt: "Modern clinic and medical care suite",
        span: "center-top",
        fit: "cover",
      },
      {
        id: "livewell-3",
        src: "/recoverandrestore/livewell.webp",
        alt: "Hospital, clinical & homecare suite",
        span: "right-top-wide",
        fit: "cover",
      },
      {
        id: "livewell-4",
        src: "/recoverandrestore/live well.webp",
        alt: "Hospital care suite still",
        span: "left-bottom",
        fit: "cover",
      },
      {
        id: "livewell-5",
        src: "/hero-wellness-sanctuary.jpg",
        alt: "Calm clinical wellness suite",
        span: "center-bottom-wide",
        fit: "cover",
      },
      {
        id: "livewell-6",
        src: "/recovery.webp",
        alt: "Medical recovery room",
        span: "right-bottom",
        fit: "cover",
      },
    ],
  },
];

export const solutions: Solution[] = [
  {
    id: "recover",
    name: "Recover & Restore",
    audience: "Wellness & longevity centres, hotel spas, fitness",
    priority: 1,
    url: "/solutions/recover",
    image: {
      id: "solution-recover",
      kind: "image",
      label: "Recover & Restore — suite still 4:3",
      aspect: "4:3",
      alt: "Recovery suite with infrared sauna and wellness equipment",
      src: "/recoverandrestore/recoverandrestoremain.webp",
    },
    hoverVideo: {
      id: "solution-recover-hover",
      kind: "video",
      label: "Recover & Restore — hover loop 4:3",
      aspect: "4:3",
      alt: "",
      duration: "4–6s loop",
    },
  },
  {
    id: "agewell",
    name: "AgeWell",
    audience: "Senior living & mobility assist",
    priority: 2,
    url: "/solutions/agewell",
    image: {
      id: "solution-agewell",
      kind: "image",
      label: "AgeWell — still 16:10",
      aspect: "16:10",
      alt: "Mobility and comfort equipment in a senior living residence",
      src: "/recoverandrestore/agewell.webp",
    },
    hoverVideo: {
      id: "solution-agewell-hover",
      kind: "video",
      label: "AgeWell — hover loop 16:10",
      aspect: "16:10",
      alt: "",
      duration: "4–6s loop",
    },
  },
  {
    id: "rehabilitate",
    name: "Rehabilitate",
    audience: "Physio & chiropractic centres",
    priority: 3,
    url: "/solutions/rehabilitate",
    image: {
      id: "solution-rehabilitate",
      kind: "image",
      label: "Rehabilitate — still 4:3",
      aspect: "4:3",
      alt: "Recovery equipment in a physiotherapy studio",
      src: "/recoverandrestore/rehabilatemain.webp",
    },
    hoverVideo: {
      id: "solution-rehabilitate-hover",
      kind: "video",
      label: "Rehabilitate — hover loop 4:3",
      aspect: "4:3",
      alt: "",
      duration: "4–6s loop",
    },
  },
  {
    id: "livewell",
    name: "Live Well",
    audience: "Hospitals, clinics & homecare",
    priority: 4,
    url: "/solutions/live-well",
    image: {
      id: "solution-livewell",
      kind: "image",
      label: "Live Well — still 1:1",
      aspect: "1:1",
      alt: "Wellness equipment set up for a clinic or homecare setting",
      src: "/recoverandrestore/live%20well.webp",
    },
    hoverVideo: {
      id: "solution-livewell-hover",
      kind: "video",
      label: "Live Well — hover loop 1:1",
      aspect: "1:1",
      alt: "",
      duration: "4–6s loop",
    },
  },
];

/* ------------------------------------------------------------------ */
/* 4. Equipment rail                                                   */
/* ------------------------------------------------------------------ */

export const equipmentSection = {
  eyebrow: "Equipment",
  title: "The equipment.",
};

const productImage = (id: ProductId, name: string, src?: string): MediaSlot => ({
  id: `product-${id}`,
  kind: "image",
  label: `${name} — product 4:3`,
  aspect: "4:3",
  alt: `${name} photographed on a neutral backdrop`,
  src: src || undefined,
});

/**
 * Product photography lives in /public/GreenPulse/<slug>/<slug>-<n>-<view>.webp:
 * 0 banner-hero (16:9), 1 front, 2 side, 3 real-use, 4 measurements (all 4:3),
 * 5 banner-overview (16:9). `lead` picks the main image (catalog card, first in the
 * gallery; real use by default); the other shots follow. Measurements and banners
 * stay in the folder but aren't shown for now.
 */
const shotViews = {
  front: { file: "1-front", alt: "front view" },
  side: { file: "2-side", alt: "side view" },
  "real-use": { file: "3-real-use", alt: "in use" },
} as const;

type ShotView = keyof typeof shotViews;

const productShots = (
  id: ProductId,
  name: string,
  slug: string,
  { lead = "real-use", skip = [] }: { lead?: ShotView; skip?: ShotView[] } = {},
): Pick<Product, "image" | "gallery"> => {
  const slot = (slotId: string, view: ShotView) => ({
    ...productImage(slotId, name, `/GreenPulse/${slug}/${slug}-${shotViews[view].file}.webp`),
    alt: `${name} ${shotViews[view].alt}`,
  });
  const views = (Object.keys(shotViews) as ShotView[]).filter((v) => v !== lead);
  return {
    image: slot(id, lead),
    // Slot ids keep their position even when a view is skipped, so the others stay stable.
    gallery: views
      .map((view, i) => ({ view, slotId: `${id}-g${i + 1}` }))
      .filter(({ view }) => !skip.includes(view))
      .map(({ view, slotId }) => slot(slotId, view)),
  };
};

export const products: Product[] = [
  {
    id: "halo-1-infrared-sauna-single-full-spectrum",
    name: "Halo 1 Infrared Sauna (Single Person, Full Spectrum)",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Full Spectrum Infrared Saunas",
    brand: "HALO",
    url: "/products/halo-1-infrared-sauna-single-full-spectrum",
    description: "Compact single-person full-spectrum infrared sauna crafted from hemlock with tourmaline floor heating, oxygen ionizer, and 7-color chromotherapy.",
    tiers: ["Pro", "Signature"],
    specs: ["90 × 90 × 190 cm", "1350 W", "1 Person"],
    ...productShots("halo-1-infrared-sauna-single-full-spectrum", "Halo 1 Infrared Sauna (Single Person, Full Spectrum)", "halo-1"),
  },
  {
    id: "halo-1a-infrared-sauna-single-full-spectrum",
    name: "Halo 1A Infrared Sauna (Single Person, Full Spectrum)",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Full Spectrum Infrared Saunas",
    brand: "HALO",
    url: "/products/halo-1a-infrared-sauna-single-full-spectrum",
    description: "One-person infrared sauna in hemlock, with infrared heating panels, a red light heating tube and a red light therapy panel, Bluetooth audio and a 90 × 90 cm footprint.",
    tiers: ["Pro", "Signature"],
    specs: ["90 × 90 × 190 cm", "1590 W", "1 Person"],
    // Room photo from the client (Nov 2026) leads; the earlier supplier photo follows.
    image: { ...productImage("halo-1a-infrared-sauna-single-full-spectrum", "Halo 1A Infrared Sauna (Single Person, Full Spectrum)", "/GreenPulse/halo-1a/halo-1a-1-front.webp"), alt: "Halo 1A single-person infrared sauna in light hemlock with a glass door, in a bright wellness room" },
    gallery: [
      { ...productImage("halo-1a-infrared-sauna-single-full-spectrum-g1", "Halo 1A Infrared Sauna (Single Person, Full Spectrum)", "/GreenPulse/halo-1a/halo-1a-3-real-use.webp"), alt: "Halo 1A infrared sauna interior with heating panels lit" },
    ],
  },
  {
    id: "halo-2-infrared-sauna-2-person-full-spectrum",
    name: "Halo 2 Infrared Sauna (2 Person, Full Spectrum)",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Full Spectrum Infrared Saunas",
    brand: "HALO",
    url: "/products/halo-2-infrared-sauna-2-person-full-spectrum",
    description: "Two-person infrared sauna in hemlock, with infrared heating panels, a red light heating tube and a red light therapy panel, Bluetooth audio and a 120 × 90 cm footprint.",
    tiers: ["Pro", "Signature"],
    specs: ["120 × 90 × 190 cm", "1890 W", "2 Persons"],
    // Home-spa photo from the client (Nov 2026) leads; the side shot follows. The old front and in-use shots
    // (halo-2-1-front.webp, halo-2-3-real-use.webp) are no longer shown, at the client's request.
    image: { ...productImage("halo-2-infrared-sauna-2-person-full-spectrum", "Halo 2 Infrared Sauna (2 Person, Full Spectrum)", "/GreenPulse/halo-2/halo-2-1-front-spa.webp"), alt: "Halo 2 two-person infrared sauna in light wood with a glass door, in a stone-tiled home spa bathroom" },
    gallery: [
      { ...productImage("halo-2-infrared-sauna-2-person-full-spectrum-g2", "Halo 2 Infrared Sauna (2 Person, Full Spectrum)", "/GreenPulse/halo-2/halo-2-2-side.webp"), alt: "Halo 2 Infrared Sauna (2 Person, Full Spectrum) side view" },
    ],
  },
  {
    id: "halo-2a-infrared-sauna-2-person-full-spectrum",
    name: "Halo 2A Infrared Sauna (2 Person, Full Spectrum)",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Full Spectrum Infrared Saunas",
    brand: "HALO",
    url: "/products/halo-2a-infrared-sauna-2-person-full-spectrum",
    description: "Two-person full-spectrum infrared sauna in hemlock, with infrared heating panels, red light heating tubes, LED strip lighting and a resonance speaker.",
    tiers: ["Pro", "Signature"],
    specs: ["118 × 109 × 195 cm", "2020 W", "2 Persons"],
    // Room photo from the client (Nov 2026); studio shots still wanted (MEDIA_NEEDED.md).
    image: { ...productImage("halo-2a-infrared-sauna-2-person-full-spectrum", "Halo 2A Infrared Sauna (2 Person, Full Spectrum)", "/GreenPulse/halo-2a/halo-2a-3-real-use.webp"), alt: "Halo 2A two-person infrared sauna with rounded hemlock sides and glowing heaters in a modern bathroom" },
  },
  {
    id: "halo-2b-infrared-sauna-2-person-black",
    name: "Halo 2B Infrared Sauna (2 Person, Black Hemlock)",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Full Spectrum Infrared Saunas",
    brand: "HALO",
    url: "/products/halo-2b-infrared-sauna-2-person-black",
    description: "Two-person infrared sauna in Canadian hemlock with a black lacquer exterior, carbon heating panels, red light tubes and a red light therapy lamp, a starlight ceiling and dual speakers.",
    tiers: ["Pro", "Signature"],
    specs: ["120 × 105 × 190 cm", "2000 W", "2 Persons"],
    // Supplier photos (Nov 2026); replace with studio shots when available (MEDIA_NEEDED.md).
    ...productShots("halo-2b-infrared-sauna-2-person-black", "Halo 2B Infrared Sauna (2 Person, Black Hemlock)", "halo-2b", { lead: "front" }),
  },
  {
    id: "halo-3-infrared-sauna-3-person-full-spectrum",
    name: "Halo 3 Infrared Sauna (3 Person, Full Spectrum)",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Full Spectrum Infrared Saunas",
    brand: "HALO",
    url: "/products/halo-3-infrared-sauna-3-person-full-spectrum",
    description: "Three-person infrared sauna in Canadian hemlock with carbon panels and full-spectrum quartz heaters, double speakers, an oxygen ionizer and Bluetooth audio.",
    tiers: ["Pro", "Signature"],
    specs: ["150 × 120 × 190 cm", "2100 W", "3 Persons"],
    ...productShots("halo-3-infrared-sauna-3-person-full-spectrum", "Halo 3 Infrared Sauna (3 Person, Full Spectrum)", "halo-3"),
  },
  {
    id: "halo-hybrid-2-infrared-sauna-2-person",
    name: "Halo Hybrid 2 Infrared Sauna (2 Person, Carbon + Ceramic Heater)",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Full Spectrum Infrared Saunas",
    brand: "HALO",
    url: "/products/halo-hybrid-2-infrared-sauna-2-person",
    description: "Two-person infrared sauna in red cedar with ceramic and carbon panel heaters, an oxygen ionizer and USB, MP3, FM and Bluetooth audio.",
    tiers: ["Essential", "Pro"],
    specs: ["120 × 105 × 190 cm", "1750 W", "2 Persons"],
    // Only a real-use shot so far (no front/side/measurements set), so not productShots().
    image: {
      ...productImage(
        "halo-hybrid-2-infrared-sauna-2-person",
        "Halo Hybrid 2 Infrared Sauna (2 Person, Carbon + Ceramic Heater)",
        "/GreenPulse/halo-hybrid-2/halo-hybrid-2-0-real-use.webp",
      ),
      alt: "Halo Hybrid 2 Infrared Sauna (2 Person, Carbon + Ceramic Heater) in use",
    },
  },
  {
    id: "infrared-sauna-group-combination-mstar",
    name: "Halo Hybrid 3 Infrared Sauna (3 Person, Carbon + Ceramic Heater)",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Full Spectrum Infrared Saunas",
    brand: "HALO",
    url: "/products/infrared-sauna-group-combination-mstar",
    description: "Luxury three-person hybrid infrared sauna combining far-infrared carbon panels with full-spectrum quartz heating, red cedar or hemlock build, and tourmaline floor.",
    tiers: ["Essential", "Pro"],
    specs: ["150 × 120 × 190 cm", "2100 W", "3 Persons"],
    // No product photography yet (the mockup collages are internal only).
    image: productImage(
      "infrared-sauna-group-combination-mstar",
      "Halo Hybrid 3 Infrared Sauna (3 Person, Carbon + Ceramic Heater)",
    ),
  },
  {
    id: "halo-4a-infrared-sauna-4-person-black",
    name: "Halo 4A Infrared Sauna (4 Person, Black Hemlock)",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Full Spectrum Infrared Saunas",
    brand: "HALO",
    url: "/products/halo-4a-infrared-sauna-4-person-black",
    description: "Four-person infrared sauna with a hemlock interior and black-painted exterior, infrared heating panels, a red light therapy panel and a Wi-Fi touch-screen controller.",
    tiers: ["Pro", "Signature"],
    specs: ["180 × 120 × 200 cm", "3655 W", "4 Persons"],
    // Room photo from the client (Nov 2026); studio shots still wanted (MEDIA_NEEDED.md).
    image: { ...productImage("halo-4a-infrared-sauna-4-person-black", "Halo 4A Infrared Sauna (4 Person, Black Hemlock)", "/GreenPulse/halo-4a/halo-4a-3-real-use.webp"), alt: "Halo 4A four-person infrared sauna with black ribbed exterior, curved glass front and warm interior lighting" },
  },
  {
    id: "arctic-ring-round-cold-plunge",
    name: "Arctic Ring Cold Plunge (Round, Single Person)",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-ring-round-cold-plunge",
    description: "Round single-person cold plunge with a 304 stainless steel interior, 0.8 HP water chiller and circulation filtration, cooling to 3 °C for indoor or outdoor use.",
    tiers: ["Essential", "Pro"],
    specs: ["Ø 90 × 75 cm", "0.8 HP chiller", "1 Person"],
    ...productShots("arctic-ring-round-cold-plunge", "Arctic Ring Cold Plunge (Round, Single Person)", "arctic-ring"),
  },
  {
    id: "arctic-ring-1a-round-cold-plunge",
    name: "Arctic Ring 1A Cold Plunge (Round, Single Person)",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-ring-1a-round-cold-plunge",
    description: "Round single-person cold plunge with a separate 1 HP chiller unit with screen and Wi-Fi app control, filtration and a 1.5 m hose set, cooling to 5 °C, in wood-look or black.",
    tiers: ["Pro", "Signature"],
    specs: ["Ø 86 × 100 cm", "1 HP Chiller", "Wi-Fi App"],
    // Four supplier renders (Nov 2026): wood-look front and angle, black angle and front.
    image: {
      ...productImage("arctic-ring-1a-round-cold-plunge", "Arctic Ring 1A Cold Plunge (Round, Single Person)", "/GreenPulse/arctic-ring-1a/arctic-ring-1a-1-front.webp"),
      alt: "Arctic Ring 1A round cold plunge with wood-look panels and a steel rim, front view with the separate chiller unit and its fan and display",
    },
    gallery: [
      {
        ...productImage("arctic-ring-1a-round-cold-plunge-g1", "Arctic Ring 1A Cold Plunge (Round, Single Person)", "/GreenPulse/arctic-ring-1a/arctic-ring-1a-2-side.webp"),
        alt: "Arctic Ring 1A wood-look round cold plunge from the side, with the chiller unit and its vented panel and hose connector",
      },
      {
        ...productImage("arctic-ring-1a-round-cold-plunge-g2", "Arctic Ring 1A Cold Plunge (Round, Single Person)", "/GreenPulse/arctic-ring-1a/arctic-ring-1a-3-black-side.webp"),
        alt: "Arctic Ring 1A in black, side view of the round tub beside the chiller unit",
      },
      {
        ...productImage("arctic-ring-1a-round-cold-plunge-g3", "Arctic Ring 1A Cold Plunge (Round, Single Person)", "/GreenPulse/arctic-ring-1a/arctic-ring-1a-4-black-front.webp"),
        alt: "Arctic Ring 1A in black, front view showing the round tub and the chiller's fan and display",
      },
    ],
  },
  {
    id: "cold-plunge-tub-new-ice-bath",
    name: "Arctic Tub Cold Plunge Ice Bath Tub",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/cold-plunge-tub-new-ice-bath",
    description: "Full-size one-piece composite cold plunge tub with two-stage filtration, purpose-designed water nozzles and a safety drain, paired with a high-power chiller.",
    tiers: ["Pro", "Signature"],
    specs: ["170 × 80 cm", "421 / 483 L", "2-Stage Filtration"],
    ...productShots("cold-plunge-tub-new-ice-bath", "Arctic Tub Cold Plunge Ice Bath Tub", "arctic-tub"),
  },
  {
    id: "arctic-flex-foldable-cold-plunge",
    name: "Arctic Flex Foldable Cold Plunge (Rectangular, Single Person)",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-flex-foldable-cold-plunge",
    description: "Inflatable single-person ice bath tub (561 L, 1654 × 850 × 730 mm) with 8 cm drop-stitch PVC walls, a supportive slanted side, cover, pump and carry bag. Chiller available to pair.",
    tiers: ["Essential", "Pro"],
    specs: ["Inflatable", "561 L", "1 Person"],
    // Photo from the client (Nov 2026); studio shots still wanted (MEDIA_NEEDED.md).
    image: { ...productImage("arctic-flex-foldable-cold-plunge", "Arctic Flex Foldable Cold Plunge (Rectangular, Single Person)", "/GreenPulse/arctic-flex/arctic-flex-3-real-use.webp"), alt: "Woman relaxing in the Arctic Flex black inflatable ice bath tub on a terrace overlooking a lake" },
  },
  {
    id: "arctic-octa-cold-plunge",
    name: "Arctic Octa Foldable Cold Plunge (Octagonal, Group)",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-octa-cold-plunge",
    description: "Extra-large inflatable octagonal ice bath for 4 to 8 people (1837 L, 2000 × 2000 × 740 mm), with cover, pump and carry bag. Chiller available to pair.",
    tiers: ["Essential", "Pro"],
    specs: ["Inflatable", "1837 L", "4–8 People"],
    // Photo from the client (Nov 2026); studio shots still wanted (MEDIA_NEEDED.md).
    image: { ...productImage("arctic-octa-cold-plunge", "Arctic Octa Foldable Cold Plunge (Octagonal, Group)", "/GreenPulse/arctic-octa/arctic-octa-3-real-use.webp"), alt: "Arctic Octa black octagonal inflatable ice bath filled with water on a garden patio" },
  },
  {
    id: "arctic-steel-stainless-steel-cold-plunge-tub",
    name: "Arctic Steel Stainless Steel Cold Plunge Tub (Oval)",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-steel-stainless-steel-cold-plunge-tub",
    description: "Oval stainless steel cold plunge tub (450 L, 1500 × 770 × 610 mm, size customisable) for spas, gyms and private homes. Chiller available to pair.",
    tiers: ["Pro", "Signature"],
    specs: ["Stainless Steel", "450 L", "Custom Sizes"],
    // Photo from the client (Nov 2026); studio shots still wanted (MEDIA_NEEDED.md).
    image: { ...productImage("arctic-steel-stainless-steel-cold-plunge-tub", "Arctic Steel Stainless Steel Cold Plunge Tub (Oval)", "/GreenPulse/arctic-steel/arctic-steel-3-real-use.webp"), alt: "Arctic Steel oval stainless steel cold plunge tub filled with water, connected to its chiller unit" },
  },
  {
    id: "arctic-barrel-cold-plunge-drum",
    name: "Arctic Barrel Wooden Cold Plunge Drum",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-barrel-cold-plunge-drum",
    description: "Upright red pine wood cold plunge drum with a stainless steel tub, steps and handrails, and a built-in 1 HP chiller with ozone sterilisation, for indoor or outdoor use.",
    tiers: ["Pro", "Signature"],
    specs: ["Ø 90 × 110 cm", "1 HP Chiller", "Ozone"],
    // Four supplier renders (Nov 2026); the client's earlier room photo was dropped at their request.
    // The renders include a top-angle and an overhead view, so the gallery is written out
    // instead of using productShots().
    image: {
      ...productImage("arctic-barrel-cold-plunge-drum", "Arctic Barrel Wooden Cold Plunge Drum", "/GreenPulse/arctic-barrel/arctic-barrel-1-front.webp"),
      alt: "Arctic Barrel dark wood-clad cold plunge drum with steel rim, three wooden steps, handrails and built-in chiller with display",
    },
    gallery: [
      {
        ...productImage("arctic-barrel-cold-plunge-drum-g1", "Arctic Barrel Wooden Cold Plunge Drum", "/GreenPulse/arctic-barrel/arctic-barrel-2-side.webp"),
        alt: "Arctic Barrel side view: steps and chiller housing beside the upright wood-clad drum",
      },
      {
        ...productImage("arctic-barrel-cold-plunge-drum-g2", "Arctic Barrel Wooden Cold Plunge Drum", "/GreenPulse/arctic-barrel/arctic-barrel-6-top-angle.webp"),
        alt: "Arctic Barrel from above at an angle, showing the dark interior of the drum and the wooden steps",
      },
      {
        ...productImage("arctic-barrel-cold-plunge-drum-g3", "Arctic Barrel Wooden Cold Plunge Drum", "/GreenPulse/arctic-barrel/arctic-barrel-7-overhead.webp"),
        alt: "Arctic Barrel overhead view of the round drum with its inner seat and the steps with handrails",
      },
    ],
  },
  {
    // Split from Arctic Barrel (Nov 2026): the client sells the steel and wood drums as separate products.
    id: "arctic-barrel-steel-cold-plunge-drum",
    name: "Arctic Barrel Steel Stainless Steel Cold Plunge Drum",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-barrel-steel-cold-plunge-drum",
    description: "All-in-one stainless steel cold plunge with a built-in 1 HP chiller, 1 kW heater (0–40 °C), two-stage filtration, ozone and handrails, for pool decks, spas and gyms.",
    tiers: ["Pro", "Signature"],
    specs: ["Chiller + Heater", "0–40 °C", "113 × 78 × 183 cm"],
    // Photo collage from the client (Nov 2026); studio shots still wanted (MEDIA_NEEDED.md).
    image: { ...productImage("arctic-barrel-steel-cold-plunge-drum", "Arctic Barrel Steel Stainless Steel Cold Plunge Drum", "/GreenPulse/arctic-barrel-steel/arctic-barrel-steel-3-real-use.webp"), alt: "Arctic Barrel Steel stainless steel cold plunge drum with handrails and built-in chiller beside an indoor pool, with close-ups of the water, chiller fan and side panel" },
  },
  {
    id: "cold-plunge-foldable-aircore",
    name: "Arctic Fold Portable Foldable Cold Plunge",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/cold-plunge-foldable-aircore",
    description: "Foldable portable cold plunge",
    tiers: ["Essential", "Pro"],
    specs: ["Foldable", "Portable", "Cold Plunge"],
    ...productShots("cold-plunge-foldable-aircore", "Arctic Fold Portable Foldable Cold Plunge", "arctic-fold"),
  },
  {
    id: "arctic-zero-mini-cryotherapy-chamber",
    name: "Arctic Zero Mini Cryotherapy Chamber",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-zero-mini-cryotherapy-chamber",
    description: "Compact, fully automated cryosauna with a 7\" touch screen, 1 m² footprint and operating range of −110 to −180 °C.",
    tiers: ["Pro", "Signature"],
    specs: ["−110 to −180 °C", "1.5 kW", "1 m² Footprint"],
    // Only the client's room photo (Nov 2026) is shown; the old front, in-use and side shots were dropped at
    // the client's request.
    image: { ...productImage("arctic-zero-mini-cryotherapy-chamber", "Arctic Zero Mini Cryotherapy Chamber", "/GreenPulse/arctic-zero/arctic-zero-1-front-room.webp"), alt: "Arctic Zero cryotherapy chamber in dark green with its touch-screen control panel, in a treatment room" },
  },
  {
    id: "cryo-chill-cryome-icechill",
    name: "Arctic Chill Nitrogen Cryotherapy Chamber (1–2 Person, Breathable Air)",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/cryo-chill-cryome-icechill",
    description: "Walk-in nitrogen cryochamber for one or two people with breathable air inside, running at −80 to −110 °C with a 20\" operator touchscreen.",
    tiers: ["Pro", "Signature"],
    specs: ["−80 to −110 °C","1–2 Person","Breathable Air"],
    ...productShots("cryo-chill-cryome-icechill", "Arctic Chill Nitrogen Cryotherapy Chamber (1–2 Person, Breathable Air)", "arctic-chill"),
  },
  {
    id: "cryo-one-cryome",
    name: "Arctic One Individual Cryotherapy Cryosauna",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/cryo-one-cryome",
    description: "Single-person nitrogen cryosauna with a height-adjustable elevator, 7\" operator and 10\" client displays, operating at −110 to −180 °C.",
    tiers: ["Pro", "Signature"],
    specs: ["−110 to −180 °C","1.5 kW","Electric Elevator"],
    ...productShots("cryo-one-cryome", "Arctic One Individual Cryotherapy Cryosauna", "arctic-one"),
  },
  {
    id: "cryo-ultra-cryome-pro",
    name: "Arctic Ultra Premium Cryotherapy Cryosauna (High Throughput)",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/cryo-ultra-cryome-pro",
    description: "Premium single-person cryosauna built for up to 90 sessions a day, with auto-drying and a 3-minute pre-cool.",
    tiers: ["Pro", "Signature"],
    specs: ["−110 to −180 °C","90 Sessions/Day","Auto-Drying"],
    ...productShots("cryo-ultra-cryome-pro", "Arctic Ultra Premium Cryotherapy Cryosauna (High Throughput)", "arctic-ultra"),
  },
  {
    id: "arctic-cube-cryotherapy-chamber",
    name: "Arctic Cube Cryotherapy Chamber",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-cube-cryotherapy-chamber",
    description: "Nitrogen whole-body cryotherapy chamber running at −110 to −150 °C, with operator, humidity and oxygen monitoring, on a 1450 × 780 mm footprint. Run by a trained operator.",
    tiers: ["Pro", "Signature"],
    specs: ["−110 to −150 °C", "Liquid Nitrogen", "1450 × 780 mm"],
    // New in the November 2026 catalogue refresh: placeholder frame until photos arrive (MEDIA_NEEDED.md).
    // Supplier photo (Nov 2026); replace with studio shots when available (MEDIA_NEEDED.md).
    image: { ...productImage("arctic-cube-cryotherapy-chamber", "Arctic Cube Cryotherapy Chamber", "/GreenPulse/arctic-cube/arctic-cube-3-real-use.webp"), alt: "Arctic Cube cryotherapy chamber running with cold vapour" },
  },
  {
    id: "arctic-pod-mini-cryotherapy-chamber",
    name: "Arctic Pod Mini Cryotherapy Chamber",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Cryo & Ice Bath Systems",
    brand: "ARCTIC",
    url: "/products/arctic-pod-mini-cryotherapy-chamber",
    description: "Compact single-person cryotherapy chamber with a small footprint, run by a trained operator.",
    tiers: ["Pro", "Signature"],
    specs: ["Cryotherapy", "Compact Chamber", "1 Person"],
    // New in the November 2026 catalogue refresh: placeholder frame until photos arrive (MEDIA_NEEDED.md).
    image: productImage("arctic-pod-mini-cryotherapy-chamber", "Arctic Pod Mini Cryotherapy Chamber"),
  },
  {
    id: "led-therapy-full-stand",
    name: "Luma Stand Full Body LED Light Therapy Stand",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Photobiomodulation & Red Light Therapy",
    brand: "LUMA",
    url: "/products/led-therapy-full-stand",
    description: "Full-body LED light therapy stand with 12,312 LEDs at 1,500 W, four wavelengths and simple button control.",
    tiers: ["Pro", "Signature"],
    specs: ["12,312 LEDs", "1500 W", "4 Wavelengths"],
    ...productShots("led-therapy-full-stand", "Luma Stand Full Body LED Light Therapy Stand", "luma-stand"),
  },
  {
    id: "led-therapy-full-stand-2",
    name: "Luma Stand Pro Full Body LED Light Therapy Stand (Independent Wavelength Control)",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Photobiomodulation & Red Light Therapy",
    brand: "LUMA",
    url: "/products/led-therapy-full-stand-2",
    description: "Full-body LED light therapy stand with 9,600 LEDs, five wavelengths, independent wavelength control and preset protocols.",
    tiers: ["Pro", "Signature"],
    specs: ["9,600 LEDs", "1500 W", "Independent Control"],
    ...productShots("led-therapy-full-stand-2", "Luma Stand Pro Full Body LED Light Therapy Stand (Independent Wavelength Control)", "luma-stand-pro", { skip: ["front", "side"] }),
  },
  {
    id: "luma-cocoon-full-body-led-light-therapy-bed",
    name: "Luma Cocoon Full Body LED Light Therapy Bed",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Photobiomodulation & Red Light Therapy",
    brand: "LUMA",
    url: "/products/luma-cocoon-full-body-led-light-therapy-bed",
    description: "Full-body clamshell LED light therapy bed with 21,600 LEDs at 3,000 W, a control tablet, Bluetooth music and independent wavelength control.",
    tiers: ["Pro", "Signature"],
    specs: ["21,600 LEDs", "3000 W", "Clamshell Bed"],
    ...productShots("luma-cocoon-full-body-led-light-therapy-bed", "Luma Cocoon Full Body LED Light Therapy Bed", "luma-cocoon"),
  },
  {
    id: "luma-cocoon-pro-full-body-led-light-therapy-bed",
    name: "Luma Cocoon Pro Full Body LED Light Therapy Bed with PEMF",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Photobiomodulation & Red Light Therapy",
    brand: "LUMA",
    url: "/products/luma-cocoon-pro-full-body-led-light-therapy-bed",
    description: "Advanced full-body clamshell LED light therapy bed with 41,600 LEDs at 6,500 W, PEMF, a control tablet and independent wavelength control.",
    tiers: ["Pro", "Signature"],
    specs: ["41,600 LEDs", "6500 W", "PEMF"],
    ...productShots("luma-cocoon-pro-full-body-led-light-therapy-bed", "Luma Cocoon Pro Full Body LED Light Therapy Bed with PEMF", "luma-cocoon-pro"),
  },
  {
    id: "led-therapy-full-body-stand-chamber",
    name: "Luma Dome Full Body LED Light Therapy Chamber",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Photobiomodulation & Red Light Therapy",
    brand: "LUMA",
    url: "/products/led-therapy-full-body-stand-chamber",
    description: "Walk-in full-body LED light therapy chamber with 48,000 LEDs at 6,500 to 7,000 W, five wavelengths and independent wavelength control.",
    tiers: ["Pro", "Signature"],
    specs: ["48,000 LEDs", "6500–7000 W", "Walk-In Chamber"],
    ...productShots("led-therapy-full-body-stand-chamber", "Luma Dome Full Body LED Light Therapy Chamber", "luma-dome"),
  },
  {
    id: "hbot-single-cube-chamber",
    name: "Oxa Cube Solo Hyperbaric Oxygen Chamber (HBOT, Single)",
    category: "Oxygen & Hyperbaric (Air)",
    modality: "air",
    subCategory: "Hyperbaric Oxygen Therapy (HBOT)",
    brand: "OXA",
    url: "/products/hbot-single-cube-chamber",
    description: "Single-user hyperbaric oxygen chamber rated 2.0 ATA, with a steel cabin, high-transparency acrylic door and a 10 L/min oxygen generator.",
    tiers: ["Pro", "Signature"],
    specs: ["2.0 ATA", "1900 × 900 × 1950 mm", "1 Person"],
    ...productShots("hbot-single-cube-chamber", "Oxa Cube Solo Hyperbaric Oxygen Chamber (HBOT, Single)", "oxa-cube-solo"),
  },
  {
    id: "hbot-double-cube-chamber",
    name: "Oxa Cube Duo Hyperbaric Oxygen Chamber (HBOT, Double)",
    category: "Oxygen & Hyperbaric (Air)",
    modality: "air",
    subCategory: "Hyperbaric Oxygen Therapy (HBOT)",
    brand: "OXA",
    url: "/products/hbot-double-cube-chamber",
    description: "Two-user hyperbaric oxygen chamber rated 2.0 ATA, with a steel cabin, carbon steel door and a 15 L/min oxygen generator.",
    tiers: ["Pro", "Signature"],
    specs: ["2.0 ATA", "2000 × 1800 × 1900 mm", "2 Persons"],
    ...productShots("hbot-double-cube-chamber", "Oxa Cube Duo Hyperbaric Oxygen Chamber (HBOT, Double)", "oxa-cube-duo"),
  },
  {
    id: "hbot-single-mini-komjet",
    name: "Oxa Mini Portable Hyperbaric Oxygen Chamber (HBOT)",
    category: "Oxygen & Hyperbaric (Air)",
    modality: "air",
    subCategory: "Hyperbaric Oxygen Therapy (HBOT)",
    brand: "OXA",
    url: "/products/hbot-single-mini-komjet",
    description: "Compact single-user hyperbaric oxygen chamber rated 2.0 ATA, 1500 × 900 × 1950 mm, with a carbon steel door and a 15 L/min oxygen generator.",
    tiers: ["Essential", "Pro"],
    specs: ["2.0 ATA", "1500 × 900 × 1950 mm", "1 Person"],
    // No product photography yet (the mockup collages are internal only).
    image: productImage(
      "hbot-single-mini-komjet",
      "Oxa Mini Portable Hyperbaric Oxygen Chamber (HBOT)",
    ),
  },
  {
    id: "oxy-1-hyperbaric-oxygen-chamber-single",
    name: "Oxy 1 Hyperbaric Oxygen Chamber (HBOT, Single)",
    category: "Oxygen & Hyperbaric (Air)",
    modality: "air",
    subCategory: "Hyperbaric Oxygen Therapy (HBOT)",
    brand: "OXA",
    url: "/products/oxy-1-hyperbaric-oxygen-chamber-single",
    description: "Single-seat hyperbaric oxygen chamber offered at 1.5 ATA or 2.0 ATA, with a 10 L/min oxygen flow, custom colours and an optional red-light version.",
    tiers: ["Pro", "Signature"],
    specs: ["1.5 / 2.0 ATA", "1 Seat", "10 L/min O₂"],
    ...productShots("oxy-1-hyperbaric-oxygen-chamber-single", "Oxy 1 Hyperbaric Oxygen Chamber (HBOT, Single)", "oxy-1"),
  },
  {
    id: "oxy-2-hyperbaric-oxygen-chamber-double",
    name: "Oxy 2 Hyperbaric Oxygen Chamber (HBOT, Double)",
    category: "Oxygen & Hyperbaric (Air)",
    modality: "air",
    subCategory: "Hyperbaric Oxygen Therapy (HBOT)",
    brand: "OXA",
    url: "/products/oxy-2-hyperbaric-oxygen-chamber-double",
    description: "Two-seat hyperbaric oxygen chamber offered at 1.5 ATA or 2.0 ATA, with a 15 L/min oxygen flow, custom colours and an optional red-light version.",
    tiers: ["Pro", "Signature"],
    specs: ["1.5 / 2.0 ATA", "2 Seats", "15 L/min O₂"],
    ...productShots("oxy-2-hyperbaric-oxygen-chamber-double", "Oxy 2 Hyperbaric Oxygen Chamber (HBOT, Double)", "oxy-2"),
  },
  {
    id: "massage-chair-mid-range-lion",
    name: "Serene Mid Full Body Massage Chair",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Robotic & SL-Track Massage Systems",
    brand: "SERENE",
    url: "/products/massage-chair-mid-range-lion",
    description: "Full-body 3D massage chair with a super-long SL track, full-body airbags, body scan, 3 zero-gravity positions and 12 programmes.",
    tiers: ["Essential", "Pro"],
    specs: ["3D + SL Track", "12 Programmes", "3 Zero-Gravity"],
    ...productShots("massage-chair-mid-range-lion", "Serene Mid Full Body Massage Chair", "serene-mid"),
  },
  {
    id: "serene-elite-massage-chair",
    name: "Serene Elite Premium Full Body Massage Chair",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Robotic & SL-Track Massage Systems",
    brand: "SERENE",
    url: "/products/serene-elite-massage-chair",
    description: "Elite 4D smart massage chair with 38–118 mm adjustable depth, SL track, body scan, heel rocking and a touchscreen controller.",
    tiers: ["Pro", "Signature"],
    specs: ["4D Mechanism", "38–118 mm Depth", "170 W"],
    // Front shot removed at the client's request (Nov 2026): the logo on the headrest was garbled.
    ...productShots("serene-elite-massage-chair", "Serene Elite Premium Full Body Massage Chair", "serene-elite", { skip: ["front"] }),
  },
  {
    id: "lounge-sl-massage-chair",
    name: "Serene Lounge SL Track Massage Chair",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Robotic & SL-Track Massage Systems",
    brand: "SERENE",
    url: "/products/lounge-sl-massage-chair",
    description: "Lounge-style SL-track massage chair with electric recline, waist heating, a separate footstool and 5 automatic programmes.",
    tiers: ["Essential", "Pro"],
    specs: ["SL Track", "5 Programmes", "≤ 55 dB"],
    ...productShots("lounge-sl-massage-chair", "Serene Lounge SL Track Massage Chair", "serene-lounge"),
  },
  {
    id: "lounge-360-massage-chair",
    name: "Serene 360 Lounge Massage Chair",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Robotic & SL-Track Massage Systems",
    brand: "SERENE",
    url: "/products/lounge-360-massage-chair",
    description: "Compact 360° rotating lounge massage chair with slim 2D massage, 3 programmes, a separate footstool and USB-C battery operation.",
    tiers: ["Essential", "Pro"],
    specs: ["360° Rotation", "2D Massage", "2600 mAh Battery"],
    ...productShots("lounge-360-massage-chair", "Serene 360 Lounge Massage Chair", "serene-360"),
  },
  {
    id: "comfort-sl-massage-chair",
    name: "Serene Comfort SL Track Massage Chair",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Robotic & SL-Track Massage Systems",
    brand: "SERENE",
    url: "/products/comfort-sl-massage-chair",
    description: "Compact SL-curve massage chair with zero-gravity recline, waist heating, leg airbags, voice control and 8 automatic programmes.",
    tiers: ["Essential", "Pro"],
    specs: ["SL Curve", "Zero-Gravity", "8 Programmes"],
    ...productShots("comfort-sl-massage-chair", "Serene Comfort SL Track Massage Chair", "serene-comfort"),
  },
  {
    id: "serene-classic-massage-chair",
    name: "Serene Classic Full Body Massage Chair",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Robotic & SL-Track Massage Systems",
    brand: "SERENE",
    url: "/products/serene-classic-massage-chair",
    description: "Full-body massage chair with automatic programmes and recline, a dependable everyday chair for homes, lounges and waiting areas.",
    tiers: ["Essential", "Pro"],
    specs: ["Full Body", "Auto Programmes", "Recline"],
    // New in the November 2026 catalogue refresh: placeholder frame until photos arrive (MEDIA_NEEDED.md).
    image: productImage("serene-classic-massage-chair", "Serene Classic Full Body Massage Chair"),
  },
  {
    id: "serene-lounge-lite-massage-chair",
    name: "Serene Lounge Lite Compact Massage Armchair",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Robotic & SL-Track Massage Systems",
    brand: "SERENE",
    url: "/products/serene-lounge-lite-massage-chair",
    description: "Compact massage armchair with back kneading and heat, 12 airbags, a lift function for older users and a 15-minute auto timer, weighing just 9.1 kg.",
    tiers: ["Essential", "Pro"],
    specs: ["Kneading + Heat", "12 Airbags", "9.1 kg"],
    // New in the November 2026 catalogue refresh: placeholder frame until photos arrive (MEDIA_NEEDED.md).
    // Room shot from the client (Nov 2026) leads; the two supplier photos follow.
    image: { ...productImage("serene-lounge-lite-massage-chair", "Serene Lounge Lite Compact Massage Armchair", "/GreenPulse/serene-lounge-lite/serene-lounge-lite-3-real-use.webp"), alt: "Serene Lounge Lite compact massage armchair in orange and cream in a GreenPulse wellness lounge" },
    gallery: [
      { ...productImage("serene-lounge-lite-massage-chair-g1", "Serene Lounge Lite Compact Massage Armchair", "/GreenPulse/serene-lounge-lite/serene-lounge-lite-1-front.webp"), alt: "Serene Lounge Lite compact massage armchair in white and grey" },
      { ...productImage("serene-lounge-lite-massage-chair-g2", "Serene Lounge Lite Compact Massage Armchair", "/GreenPulse/serene-lounge-lite/serene-lounge-lite-2-side.webp"), alt: "Serene Lounge Lite compact massage armchair in orange and cream" },
    ],
  },
  {
    id: "serene-360-swivel-massage-chair",
    name: "Serene 360 Swivel Lounge Massage Chair",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Robotic & SL-Track Massage Systems",
    brand: "SERENE",
    url: "/products/serene-360-swivel-massage-chair",
    description: "Swivel massage lounge chair on a 360° rotating base, with rotary kneading and tapping, seat heat and vibration, 160° electric recline and a Bluetooth speaker.",
    tiers: ["Essential", "Pro"],
    specs: ["360° Swivel Base", "160° Recline", "96 W"],
    // New in the November 2026 catalogue refresh: placeholder frame until photos arrive (MEDIA_NEEDED.md).
    // Supplier photo (Nov 2026); replace with studio shots when available (MEDIA_NEEDED.md).
    image: { ...productImage("serene-360-swivel-massage-chair", "Serene 360 Swivel Lounge Massage Chair", "/GreenPulse/serene-360-swivel/serene-360-swivel-3-real-use.webp"), alt: "Serene 360 Swivel massage chair on its rotating base" },
  },
  {
    id: "pulsewave-go-wireless-air-compression-boots",
    name: "PulseWave Go Wireless Air Compression Boots",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-go-wireless-air-compression-boots",
    description: "Wireless air compression boots with an on-boot LED controller, Bluetooth sync, 5 overlapping chambers and 50–150 mmHg.",
    tiers: ["Essential", "Pro"],
    specs: ["5 Chambers", "50–150 mmHg", "Wireless"],
    // Gym photo from the client (Nov 2026) leads; the earlier in-use shot (pulsewave-go-3-real-use.webp) showed red
    // lights the Go doesn't have, so it is no longer shown.
    image: { ...productImage("pulsewave-go-wireless-air-compression-boots", "PulseWave Go Wireless Air Compression Boots", "/GreenPulse/pulsewave-go/pulsewave-go-3-real-use-v2.webp"), alt: "Woman relaxing against a gym wall wearing PulseWave Go wireless compression boots with on-boot controllers" },
    gallery: [
      { ...productImage("pulsewave-go-wireless-air-compression-boots-g1", "PulseWave Go Wireless Air Compression Boots", "/GreenPulse/pulsewave-go/pulsewave-go-1-front.webp"), alt: "PulseWave Go Wireless Air Compression Boots front view" },
      { ...productImage("pulsewave-go-wireless-air-compression-boots-g2", "PulseWave Go Wireless Air Compression Boots", "/GreenPulse/pulsewave-go/pulsewave-go-2-side.webp"), alt: "PulseWave Go Wireless Air Compression Boots side view" },
    ],
  },
  {
    id: "compression-system-konbest-9690k",
    name: "PulseWave Pro 6 Air Compression Recovery System (6-Chamber)",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/compression-system-konbest-9690k",
    description: "Professional 6-chamber compression system with an LED touch screen, app control, 30–260 mmHg and a quiet brushless pump.",
    tiers: ["Essential", "Pro"],
    specs: ["6 Chambers", "30–260 mmHg", "App Control"],
    ...productShots("compression-system-konbest-9690k", "PulseWave Pro 6 Air Compression Recovery System (6-Chamber)", "pulsewave-pro-6"),
  },
  {
    id: "pulsewave-pro-8-air-compression-recovery-system-8-chamber",
    name: "PulseWave Pro 8 Air Compression Recovery System (8-Chamber)",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-pro-8-air-compression-recovery-system-8-chamber",
    description: "Professional 8-chamber compression system with a high-flow pump up to 260 mmHg, touch screen, app control and zone selection.",
    tiers: ["Essential", "Pro"],
    specs: ["8 Chambers", "30–260 mmHg", "App Control"],
    image: productImage(
      "pulsewave-pro-8-air-compression-recovery-system-8-chamber",
      "PulseWave Pro 8 Air Compression Recovery System (8-Chamber)",
    ),
  },
  {
    id: "pulsewave-4-air-compression-boots-wireless-app-control",
    name: "PulseWave 4 Air Compression Boots (4-Chamber, Wireless, App Control)",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-4-air-compression-boots-wireless-app-control",
    description: "Wireless 4-chamber compression boots with detachable pump modules, independent leg settings and app control.",
    tiers: ["Essential", "Pro"],
    specs: ["4 Chambers", "30–240 mmHg", "Wireless + App"],
    ...productShots("pulsewave-4-air-compression-boots-wireless-app-control", "PulseWave 4 Air Compression Boots (4-Chamber, Wireless, App Control)", "pulsewave-4"),
  },
  {
    id: "pulsewave-4-plus-air-compression-boots",
    name: "PulseWave 4 Plus Air Compression Boots (4-Chamber, App Control)",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-4-plus-air-compression-boots",
    description: "Wireless 4-chamber compression boots with direct-docking pump modules, colour LCD and app sync.",
    tiers: ["Essential", "Pro"],
    specs: ["4 Chambers", "30–240 mmHg", "Independent Legs"],
    ...productShots("pulsewave-4-plus-air-compression-boots", "PulseWave 4 Plus Air Compression Boots (4-Chamber, App Control)", "pulsewave-4-plus"),
  },
  {
    id: "pulsewave-4-direct-air-compression-boots",
    name: "PulseWave 4 Direct Air Compression Boots (4-Chamber, Hand Controller)",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-4-direct-air-compression-boots",
    description: "Hand-controlled 4-chamber compression boots with a large colour LCD and physical buttons, no app needed.",
    tiers: ["Essential", "Pro"],
    specs: ["4 Chambers", "Hand Controller", "30–240 mmHg"],
    // Only a real-use shot so far, so not productShots().
    image: {
      ...productImage(
        "pulsewave-4-direct-air-compression-boots",
        "PulseWave 4 Direct Air Compression Boots (4-Chamber, Hand Controller)",
        "/GreenPulse/pulsewave-4-direct/pulsewave-4-direct-3-real-use.webp",
      ),
      alt: "PulseWave 4 Direct Air Compression Boots (4-Chamber, Hand Controller) in use",
    },
  },
  {
    id: "pulsewave-5-portable-air-compression-boots",
    name: "PulseWave 5 Portable Air Compression Boots",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-5-portable-air-compression-boots",
    description: "Portable 5-chamber compression boots with 3 preset modes, 50–200 mmHg and a clear LCD.",
    tiers: ["Essential", "Pro"],
    specs: ["5 Chambers", "50–200 mmHg", "3 Modes"],
    // Only a real-use shot so far, so not productShots().
    image: {
      ...productImage(
        "pulsewave-5-portable-air-compression-boots",
        "PulseWave 5 Portable Air Compression Boots",
        "/GreenPulse/pulsewave-5/pulsewave-5-3-real-use.webp",
      ),
      alt: "PulseWave 5 Portable Air Compression Boots in use",
    },
  },
  {
    id: "pulsewave-glow-wireless-compression-boots-with-infrared-light",
    name: "PulseWave Glow Wireless Compression Boots with Infrared Light",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-glow-wireless-compression-boots-with-infrared-light",
    description: "Wireless compression boots with built-in infrared light emitters, 5 overlapping chambers and Bluetooth sync.",
    tiers: ["Essential", "Pro"],
    specs: ["5 Chambers", "Infrared Light", "Wireless"],
    ...productShots("pulsewave-glow-wireless-compression-boots-with-infrared-light", "PulseWave Glow Wireless Compression Boots with Infrared Light", "pulsewave-glow"),
  },
  {
    id: "pulsewave-ease-air-compression-leg-massager",
    name: "PulseWave Ease Air Compression Leg Massager",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-ease-air-compression-leg-massager",
    description: "Air compression leg massager with 4 chambers, a quiet pump, 50–120 mmHg and about 4 hours of battery life.",
    tiers: ["Essential", "Pro"],
    specs: ["4 Chambers", "50–120 mmHg", "~4 h Battery"],
    ...productShots("pulsewave-ease-air-compression-leg-massager", "PulseWave Ease Air Compression Leg Massager", "pulsewave-ease"),
  },
  {
    id: "pulsewave-charge-rechargeable-air-compression-boots",
    name: "PulseWave Charge Rechargeable Air Compression Boots",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-charge-rechargeable-air-compression-boots",
    description: "Rechargeable compression boots with 4 chambers and 12 levels from 40 to 150 mmHg.",
    tiers: ["Essential", "Pro"],
    specs: ["4 Chambers", "40–150 mmHg", "12 Levels"],
    ...productShots("pulsewave-charge-rechargeable-air-compression-boots", "PulseWave Charge Rechargeable Air Compression Boots", "pulsewave-charge"),
  },
  {
    id: "pulsewave-recover-dj-m2001-air-compression-recovery-system",
    name: "PulseWave Recover Air Compression Recovery System",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-recover-dj-m2001-air-compression-recovery-system",
    description: "Air compression recovery system with 5 superimposed no-gap chambers, 3 modes and 11 levels (50–150 mmHg).",
    tiers: ["Essential", "Pro"],
    specs: ["5 Chambers", "3 Modes", "50–150 mmHg"],
    ...productShots("pulsewave-recover-dj-m2001-air-compression-recovery-system", "PulseWave Recover Air Compression Recovery System", "pulsewave-recover"),
  },
  {
    id: "pulsewave-recover-air-compression-recovery-system",
    name: "PulseWave Recover Air Compression Recovery System",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-recover-air-compression-recovery-system",
    description: "Air compression recovery system with 360° wrap-around leg sleeves, a heating function, an LCD hand controller, a 2200 mAh battery for cord-free sessions and a removable, washable inner lining.",
    tiers: ["Essential", "Pro"],
    specs: ["Heating", "Removable Lining", "2200 mAh Battery"],
    // Photo from the client (Nov 2026); studio shots still wanted (MEDIA_NEEDED.md).
    image: { ...productImage("pulsewave-recover-air-compression-recovery-system", "PulseWave Recover Air Compression Recovery System", "/GreenPulse/pulsewave-recover-hightop/pulsewave-recover-hightop-3-real-use.webp"), alt: "Woman on a gym mat wearing PulseWave Recover leg sleeves and holding its hand controller, with close-ups of the controller screen and the sleeve zip" },
  },
  {
    id: "pulsewave-max-8-chamber-air-compression-recovery-system",
    name: "PulseWave Max Rechargeable Air Compression Recovery Boots (5, 6 or 8 Chambers)",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Pneumatic Compression Systems",
    brand: "PULSEWAVE",
    url: "/products/pulsewave-max-8-chamber-air-compression-recovery-system",
    description: "Rechargeable compression boots in 5, 6 or 8 chambers, with 6 massage modes, 13 chamber combinations, 12 intensity levels, a built-in pressure sensor and an optional heated version.",
    tiers: ["Essential", "Pro"],
    specs: ["5, 6 or 8 Chambers", "12 Levels", "Heated Option"],
    // Gym photo from the client (Nov 2026; a small mark on the controller removed) is the only photo shown, at the
    // client's request; the earlier front, side and in-use shots stay in the folder.
    image: { ...productImage("pulsewave-max-8-chamber-air-compression-recovery-system", "PulseWave Max Rechargeable Air Compression Recovery Boots (5, 6 or 8 Chambers)", "/GreenPulse/pulsewave-max/pulsewave-max-3-real-use-gym.webp"), alt: "Man sitting against a gym wall in PulseWave Max compression boots, adjusting the hand controller" },
  },
  {
    id: "thrum-lite-massage-gun",
    name: "Thrum Lite Massage Gun",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Percussion Massage Therapy",
    brand: "THRUM",
    url: "/products/thrum-lite-massage-gun",
    description: "Slim mini percussion massage gun with a brushless motor, 4 speeds, 4 heads, up to 8 hours per charge and USB Type-C charging.",
    tiers: ["Essential", "Pro"],
    specs: ["Hot & Cold Head", "4 Heads", "Type-C Charging"],
    ...productShots("thrum-lite-massage-gun", "Thrum Lite Massage Gun", "thrum-lite"),
  },
  {
    id: "thrum-pro-massage-gun",
    name: "Thrum Pro Professional Massage Gun (30 Speed)",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Percussion Massage Therapy",
    brand: "THRUM",
    url: "/products/thrum-pro-massage-gun",
    description: "Full-size brushless percussion massage gun with 30 speed levels, 6 or 8 interchangeable heads and 3 to 4 hours per charge.",
    tiers: ["Essential", "Pro"],
    specs: ["30 Speeds", "6 or 8 Heads", "3–4 h Battery"],
    ...productShots("thrum-pro-massage-gun", "Thrum Pro Professional Massage Gun (30 Speed)", "thrum-pro"),
  },
  {
    id: "thrum-deep-massage-gun",
    name: "Thrum Deep Massage Gun with Heated Head",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Percussion Massage Therapy",
    brand: "THRUM",
    url: "/products/thrum-deep-massage-gun",
    description: "Brushless percussion massage gun with a heated head, massage, beauty and heating functions, 3 speeds, 5 heads and up to 10 hours per charge.",
    tiers: ["Essential", "Pro"],
    specs: ["Heated Head", "3 Speeds", "10 h Battery"],
    ...productShots("thrum-deep-massage-gun", "Thrum Deep Massage Gun with Heated Head", "thrum-deep"),
  },
  {
    id: "thrum-mini-massage-gun",
    name: "Thrum Mini Massage Gun",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Percussion Massage Therapy",
    brand: "THRUM",
    url: "/products/thrum-mini-massage-gun",
    description: "Pocket-sized percussion massage gun in cream and champagne with five interchangeable heads, one-button control and USB-C charging, made for the gym bag, desk or travel.",
    tiers: ["Essential"],
    specs: ["Pocket Size", "5 Attachments", "USB-C Charging"],
    // Styled photo from the client (Nov 2026); studio shots still wanted (MEDIA_NEEDED.md).
    image: { ...productImage("thrum-mini-massage-gun", "Thrum Mini Massage Gun", "/GreenPulse/thrum-mini/thrum-mini-1-front.webp"), alt: "Thrum Mini pocket massage gun in cream and silver on a stone stand, with four spare attachments in front" },
  },
  {
    id: "thrum-mini-sonic-massage-gun",
    name: "Thrum Mini Sonic Facial Massager",
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Percussion Massage Therapy",
    brand: "THRUM",
    url: "/products/thrum-mini-sonic-massage-gun",
    description: "Lightweight sonic facial massager with three modes (face, scalp and body) and four heads: cone, T-bar, octopus and disc, in Cloud, Cherry or Lavender.",
    tiers: ["Essential"],
    specs: ["3 Sonic Modes", "4 Heads", "Face, Scalp & Body"],
    // Supplier photos from the client (Nov 2026), with the supplier's logo removed from the body.
    image: { ...productImage("thrum-mini-sonic-massage-gun", "Thrum Mini Sonic Facial Massager", "/GreenPulse/thrum-mini-sonic/thrum-mini-sonic-4-attachments.webp"), alt: "Thrum Mini Sonic handheld sonic massager in white with a rose-gold ring, beside the disc head for facial care" },
    gallery: [
      { ...productImage("thrum-mini-sonic-massage-gun-g1", "Thrum Mini Sonic Facial Massager", "/GreenPulse/thrum-mini-sonic/thrum-mini-sonic-2-side.webp"), alt: "Thrum Mini Sonic with the T-bar head" },
      { ...productImage("thrum-mini-sonic-massage-gun-g2", "Thrum Mini Sonic Facial Massager", "/GreenPulse/thrum-mini-sonic/thrum-mini-sonic-3-real-use.webp"), alt: "Thrum Mini Sonic with the cone head" },
      { ...productImage("thrum-mini-sonic-massage-gun-g3", "Thrum Mini Sonic Facial Massager", "/GreenPulse/thrum-mini-sonic/thrum-mini-sonic-1-front.webp"), alt: "Thrum Mini Sonic with the octopus scalp head" },
    ],
  },
  {
    id: "sauna-blanket-rl301",
    name: "Ember Wrap Far Infrared Sauna Blanket",
    category: "Heat & Thermal Therapy",
    modality: "heat",
    subCategory: "Thermal & Red Light Blankets",
    brand: "EMBER / AURORA",
    url: "/products/sauna-blanket-rl301",
    description: "Full-body zip-up far-infrared sauna blanket with low-EMF carbon-fibre heating, 25–80 °C, a 5–60 minute timer and 600 W.",
    tiers: ["Essential", "Pro"],
    specs: ["Far-Infrared", "25–80 °C", "180 × 180 cm"],
    ...productShots("sauna-blanket-rl301", "Ember Wrap Far Infrared Sauna Blanket", "ember-wrap"),
  },
  {
    id: "aurora-wrap-red-light-therapy-blanket",
    name: "Aurora Wrap Red Light Therapy Blanket",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Thermal & Red Light Blankets",
    brand: "EMBER / AURORA",
    url: "/products/aurora-wrap-red-light-therapy-blanket",
    description: "Full-body flexible light blanket with 2,240 LEDs at 660 nm + 850 nm, constant and pulsed modes, and a 180 × 180 cm size.",
    tiers: ["Essential", "Pro"],
    specs: ["2,240 LEDs", "660 + 850 nm", "180 × 180 cm"],
    ...productShots("aurora-wrap-red-light-therapy-blanket", "Aurora Wrap Red Light Therapy Blanket", "aurora-wrap"),
  },
  {
    id: "frostfire-pad-cold-heat-therapy-pad",
    name: "Frostfire Pad Cold, Heat & Red Light Therapy Pad",
    // Listed with the compression products at the client's request (23 Nov 2026).
    category: "Active Recovery & Massage (Relax)",
    modality: "relax",
    subCategory: "Compression & Contrast Recovery Devices",
    brand: "FROSTFIRE",
    url: "/products/frostfire-pad-cold-heat-therapy-pad",
    description: "Wearable cold, heat and red light pad with vibration massage, 3–45 °C range and a rechargeable battery.",
    tiers: ["Essential", "Pro"],
    specs: ["3–45 °C", "Cold + Heat + Red Light", "1.2 kg"],
    ...productShots("frostfire-pad-cold-heat-therapy-pad", "Frostfire Pad Cold, Heat & Red Light Therapy Pad", "frostfire-pad"),
  },
  {
    id: "frostfire-joint-wrap",
    name: "Frostfire Joint Wrap Cold, Heat & Infrared Therapy Wrap",
    category: "Cold & Cryo Therapy",
    modality: "cold",
    subCategory: "Contrast Therapy Devices",
    brand: "FROSTFIRE",
    url: "/products/frostfire-joint-wrap",
    description: "Wearable joint wrap with cold, heat and infrared modes, a strap-and-buckle fit and one-touch controls, sized at 420 × 240 mm.",
    tiers: ["Essential", "Pro"],
    specs: ["Cold + Heat + Infrared", "420 × 240 mm", "Wearable Wrap"],
    ...productShots("frostfire-joint-wrap", "Frostfire Joint Wrap Cold, Heat & Infrared Therapy Wrap", "frostfire-joint-wrap"),
  },
  {
    id: "luma-go-portable-red-light-stand",
    name: "Luma Go 500 Portable Red Light Therapy Stand",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA",
    url: "/products/luma-go-portable-red-light-stand",
    description: "Portable red light stand: 100 LEDs at 660 nm + 850 nm, 1–20 minute sessions, switch or intelligent version.",
    tiers: ["Essential", "Pro"],
    specs: ["100 LEDs", "660 + 850 nm", "220 × 260 mm"],
    ...productShots("luma-go-portable-red-light-stand", "Luma Go 500 Portable Red Light Therapy Stand", "luma-go-500"),
  },
  {
    id: "luma-go-1000-portable-red-light-stand",
    name: "Luma Go 1000 Portable Red Light Therapy Stand",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA",
    url: "/products/luma-go-1000-portable-red-light-stand",
    description: "Portable red light stand: 200 LEDs at 660 nm + 850 nm, 1–20 minute sessions, switch or intelligent version.",
    tiers: ["Essential", "Pro"],
    specs: ["200 LEDs", "660 + 850 nm", "220 × 480 mm"],
    ...productShots("luma-go-1000-portable-red-light-stand", "Luma Go 1000 Portable Red Light Therapy Stand", "luma-go-1000"),
  },
  {
    id: "luma-go-1500-portable-red-light-stand",
    name: "Luma Go 1500 Portable Red Light Therapy Stand",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA",
    url: "/products/luma-go-1500-portable-red-light-stand",
    description: "Portable red light stand: 300 LEDs at 660 nm + 850 nm, 1–20 minute sessions, switch or intelligent version.",
    tiers: ["Essential", "Pro"],
    specs: ["300 LEDs", "660 + 850 nm", "220 × 690 mm"],
    ...productShots("luma-go-1500-portable-red-light-stand", "Luma Go 1500 Portable Red Light Therapy Stand", "luma-go-1500"),
  },
  {
    id: "led-stand-gy-t320",
    name: "Luma Tower Tall Red Light Therapy Stand",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA",
    url: "/products/led-stand-gy-t320",
    description: "Tall mobile red light stand on wheels: 320 LEDs at 660 nm + 850 nm, 300 mW/cm², 1–60 minute sessions.",
    tiers: ["Essential", "Pro"],
    specs: ["320 LEDs", "660 + 850 nm", "1–60 min"],
    ...productShots("led-stand-gy-t320", "Luma Tower Tall Red Light Therapy Stand", "luma-tower"),
  },
  {
    id: "led-lamp-focus",
    name: "Luma Spot Red Light Therapy Lamp",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA",
    url: "/products/led-lamp-focus",
    description: "Height-adjustable focused red light lamp with 18 dual-chip LEDs (660 nm + 850 nm), 54 W, bracket from 73 to 120 cm.",
    tiers: ["Essential", "Pro"],
    specs: ["18 LEDs", "54 W", "73–120 cm"],
    ...productShots("led-lamp-focus", "Luma Spot Red Light Therapy Lamp", "luma-spot"),
  },
  {
    id: "led-bracket-panel-mid",
    name: "Luma Panel Height-Adjustable Red Light Therapy Panel",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA",
    url: "/products/led-bracket-panel-mid",
    description: "Height-adjustable red light panel with 75 dual-chip LEDs, separate red / infrared control and 10 Hz / 40 Hz pulse modes.",
    tiers: ["Essential", "Pro"],
    specs: ["75 LEDs", "75 W", "10 / 40 Hz Pulse"],
    ...productShots("led-bracket-panel-mid", "Luma Panel Height-Adjustable Red Light Therapy Panel", "luma-panel"),
  },
  {
    id: "luma-beam-quad-handheld-therapy-device",
    name: "Luma Beam Quad 4-in-1 Handheld Laser, TENS & Ultrasound Device",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA BEAM",
    url: "/products/luma-beam-quad-handheld-therapy-device",
    description: "Handheld 4-in-1 device: TENS, 650 nm red laser, 808 nm infrared laser and 1 MHz ultrasound, with a rechargeable battery.",
    tiers: ["Essential", "Pro"],
    specs: ["4-in-1", "5 W", "1,850 mAh"],
    ...productShots("luma-beam-quad-handheld-therapy-device", "Luma Beam Quad 4-in-1 Handheld Laser, TENS & Ultrasound Device", "luma-beam-quad"),
  },
  {
    id: "luma-beam-wand-handheld-laser",
    name: "Luma Beam Wand Handheld Red & Infrared Laser Device",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA BEAM",
    url: "/products/luma-beam-wand-handheld-laser",
    description: "Handheld laser wand with 9 red 650 nm and 4 infrared 808 nm laser diodes, continuous and pulsed modes.",
    tiers: ["Essential", "Pro"],
    specs: ["9 × 650 nm + 4 × 808 nm", "Continuous / Pulsed", "1,500 mAh"],
    ...productShots("luma-beam-wand-handheld-laser", "Luma Beam Wand Handheld Red & Infrared Laser Device", "luma-beam-wand"),
  },
  {
    id: "luma-beam-crown-laser-therapy-cap",
    name: "Luma Beam Crown Red Light Laser Therapy Cap",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA BEAM",
    url: "/products/luma-beam-crown-laser-therapy-cap",
    description: "Wearable laser cap with 200 laser diodes at 650 nm, 1 W whole-unit power, power-bank compatible.",
    tiers: ["Essential", "Pro"],
    specs: ["200 Laser Diodes", "650 nm", "1 W"],
    ...productShots("luma-beam-crown-laser-therapy-cap", "Luma Beam Crown Red Light Laser Therapy Cap", "luma-beam-crown"),
  },
  {
    id: "luma-mask-duo-led-face-neck-mask",
    name: "Luma Mask Duo 3D LED Light Therapy Face & Neck Mask Set",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA",
    url: "/products/luma-mask-duo-led-face-neck-mask",
    description: "Rechargeable 3D LED face mask with matching neck panel: 328 face + 212 neck LEDs, four wavelengths (525, 590, 660 and 850 nm) and a 5/10/15-minute timer.",
    tiers: ["Essential", "Pro"],
    specs: ["540 LEDs", "4 Wavelengths", "Rechargeable"],
    // Supplier photos of the copper 3D model (Nov 2026). The third shot is the box contents,
    // so the alts are written out instead of using productShots' front/side/in-use defaults.
    image: {
      ...productImage("luma-mask-duo-led-face-neck-mask", "Luma Mask Duo 3D LED Light Therapy Face & Neck Mask Set", "/GreenPulse/luma-mask-duo/luma-mask-duo-3-real-use.webp"),
      alt: "Luma Mask Duo copper 3D face mask and neck panel with red LEDs lit and handheld controller",
    },
    gallery: [
      {
        ...productImage("luma-mask-duo-led-face-neck-mask-g1", "Luma Mask Duo 3D LED Light Therapy Face & Neck Mask Set", "/GreenPulse/luma-mask-duo/luma-mask-duo-1-front.webp"),
        alt: "Luma Mask Duo face mask and neck panel from the inside, showing the red LED arrays",
      },
      {
        ...productImage("luma-mask-duo-led-face-neck-mask-g2", "Luma Mask Duo 3D LED Light Therapy Face & Neck Mask Set", "/GreenPulse/luma-mask-duo/luma-mask-duo-2-side.webp"),
        alt: "Luma Mask Duo box contents: face mask, neck device, charging cable, controller and user manual",
      },
    ],
  },
  {
    id: "led-mask-gy-bmh",
    name: "Luma Shell 7-Mode LED Light Therapy Face Mask (Hard Shell)",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA",
    url: "/products/led-mask-gy-bmh",
    description: "Hard-shell LED face mask with 50 high-output LEDs and 7 adjustable modes.",
    tiers: ["Essential", "Pro"],
    specs: ["50 LEDs", "7 Modes", "ABS Shell"],
    ...productShots("led-mask-gy-bmh", "Luma Shell 7-Mode LED Light Therapy Face Mask (Hard Shell)", "luma-shell"),
  },
  {
    id: "led-mask-gy-106a",
    name: "Luma Shell 2 Multi-Wavelength LED Face Mask (Hard Shell, 7 Modes)",
    category: "Light & Photobiomodulation",
    modality: "light",
    subCategory: "Targeted Photobiomodulation Panels & Devices",
    brand: "LUMA",
    url: "/products/led-mask-gy-106a",
    description: "Hard-shell multi-wavelength LED face mask with 78 LEDs, 7 modes, 390–630 nm plus white light, rechargeable.",
    tiers: ["Essential", "Pro"],
    specs: ["78 LEDs", "7 Modes", "800 mAh"],
    ...productShots("led-mask-gy-106a", "Luma Shell 2 Multi-Wavelength LED Face Mask (Hard Shell, 7 Modes)", "luma-shell-2"),
  },
  {
    id: "glide-flex-foldable-electric-wheelchair",
    name: "Glide Flex Foldable Electric Wheelchair (X-Fold, Adjustable Seat Height)",
    category: "Mobility & Assistive Technology",
    modality: "mobility",
    subCategory: "Power Wheelchairs & Assistive Mobility",
    brand: "GLIDE",
    url: "/products/glide-flex-foldable-electric-wheelchair",
    description: "Foldable electric wheelchair with X-Fold design, 570–720 mm adjustable seat height, 200 W × 2 motors, 20 Ah lithium battery and a 159 kg capacity.",
    tiers: ["Essential", "Pro"],
    specs: ["X-Fold", "570–720 mm seat", "159 kg capacity"],
    ...productShots("glide-flex-foldable-electric-wheelchair", "Glide Flex Foldable Electric Wheelchair (X-Fold, Adjustable Seat Height)", "glide-flex"),
  },
  {
    id: "glide-trek-1-electric-wheelchair",
    name: "Glide Trek 1 Electric Wheelchair",
    category: "Mobility & Assistive Technology",
    modality: "mobility",
    subCategory: "Power Wheelchairs & Assistive Mobility",
    brand: "GLIDE",
    url: "/products/glide-trek-1-electric-wheelchair",
    description: "Compact folding electric wheelchair with a steel frame, 22 kg net weight, 250 W × 2 motors and 6 Ah / 10 Ah lithium battery options.",
    tiers: ["Essential", "Pro"],
    specs: ["22 kg", "250 W × 2", "6 / 10 Ah Lithium"],
    ...productShots("glide-trek-1-electric-wheelchair", "Glide Trek 1 Electric Wheelchair", "glide-trek-1"),
  },
  {
    id: "glide-trek-2-electric-wheelchair",
    name: "Glide Trek 2 Electric Wheelchair",
    category: "Mobility & Assistive Technology",
    modality: "mobility",
    subCategory: "Power Wheelchairs & Assistive Mobility",
    brand: "GLIDE",
    url: "/products/glide-trek-2-electric-wheelchair",
    description: "Folding electric wheelchair with an aluminium-alloy frame, 12-inch rear wheels, 22.4 kg net weight and up to 15 km range.",
    tiers: ["Essential", "Pro"],
    specs: ["22.4 kg", "Aluminium Frame", "9 / 15 km Range"],
    ...productShots("glide-trek-2-electric-wheelchair", "Glide Trek 2 Electric Wheelchair", "glide-trek-2"),
  },
  {
    id: "glide-core-wheelchair",
    name: "Glide Core Wheelchair",
    category: "Mobility & Assistive Technology",
    modality: "mobility",
    subCategory: "Power Wheelchairs & Assistive Mobility",
    brand: "GLIDE",
    url: "/products/glide-core-wheelchair",
    description: "Ergonomic folding electric wheelchair with an aluminium frame, 250 W × 2 motors, 20 km range and a 45 cm seat (51 cm optional).",
    tiers: ["Essential", "Pro"],
    specs: ["20 km Range", "6 km/h", "45 cm Seat"],
    ...productShots("glide-core-wheelchair", "Glide Core Wheelchair", "glide-core"),
  },
  {
    id: "glide-junior-pediatric-electric-wheelchair",
    name: "Glide Junior Pediatric Electric Wheelchair",
    category: "Mobility & Assistive Technology",
    modality: "mobility",
    subCategory: "Power Wheelchairs & Assistive Mobility",
    brand: "GLIDE",
    url: "/products/glide-junior-pediatric-electric-wheelchair",
    description: "Compact electric wheelchair for junior users with an aluminium frame, brushless motors and a fold of 69 × 45 × 77 cm.",
    tiers: ["Essential", "Pro"],
    specs: ["22.6 kg", "Brushless Motors", "≥ 20 km Range"],
    ...productShots("glide-junior-pediatric-electric-wheelchair", "Glide Junior Pediatric Electric Wheelchair", "glide-junior"),
  },
  {
    id: "rise-1-standing-wheelchair",
    name: "Rise 1 Standing Wheelchair",
    category: "Mobility & Assistive Technology",
    modality: "mobility",
    subCategory: "Standing Wheelchairs",
    brand: "RISE",
    url: "/products/rise-1-standing-wheelchair",
    description: "Heavy-duty electric standing wheelchair with a 48 V 600 W mid-mounted motor, dual-handle control and a 25–100 km range.",
    tiers: ["Pro", "Signature"],
    specs: ["Electric Standing", "48 V 600 W", "25–100 km Range"],
    ...productShots("rise-1-standing-wheelchair", "Rise 1 Standing Wheelchair", "rise-1"),
  },
  {
    id: "rise-2-standing-wheelchair",
    name: "Rise 2 Standing Wheelchair",
    category: "Mobility & Assistive Technology",
    modality: "mobility",
    subCategory: "Standing Wheelchairs",
    brand: "RISE",
    url: "/products/rise-2-standing-wheelchair",
    description: "Sit-and-stand electric wheelchair with a widened anti-rollover chassis, 360° joystick and 10–20 km range.",
    tiers: ["Pro", "Signature"],
    specs: ["Sit & Stand", "24 V 250 W × 2", "10–20 km Range"],
    ...productShots("rise-2-standing-wheelchair", "Rise 2 Standing Wheelchair", "rise-2"),
  },
  {
    id: "rise-3-standing-wheelchair",
    name: "Rise 3 Standing Wheelchair",
    category: "Mobility & Assistive Technology",
    modality: "mobility",
    subCategory: "Standing Wheelchairs",
    brand: "RISE",
    url: "/products/rise-3-standing-wheelchair",
    description: "5-in-1 electric standing wheelchair: vertical lift to 1 m, standing, lie-flat recline and seat tilt, with a self-locking safety system.",
    tiers: ["Pro", "Signature"],
    specs: ["5-in-1", "Lifts to 1 m", "25 km Range"],
    ...productShots("rise-3-standing-wheelchair", "Rise 3 Standing Wheelchair", "rise-3"),
  },


];

export const productById = (id: ProductId) =>
  products.find((p) => p.id === id) || products[0];

/**
 * Products taken off the site for now. They stay in this file and in Sanity so they can
 * come back by deleting the id here: getProducts() drops them, and links to them
 * (blog copy, combos) render as plain text.
 */
export const hiddenProductIds: ReadonlySet<ProductId> = new Set([
  // Archived in the November 2026 catalogue refresh (struck out in the client's product sheet).
  // Each one has a permanent redirect to its nearest replacement in next.config.ts.
  "cold-plunge-foldable-aircore", // Arctic Fold
  "cryo-chill-cryome-icechill", // Arctic Chill
  "cryo-one-cryome", // Arctic One
  "cryo-ultra-cryome-pro", // Arctic Ultra
  "led-therapy-full-stand", // Luma Stand
  "led-therapy-full-body-stand-chamber", // Luma Dome
  "oxy-1-hyperbaric-oxygen-chamber-single", // Oxy 1
  "oxy-2-hyperbaric-oxygen-chamber-double", // Oxy 2
  "hbot-single-mini-komjet", // Oxa Mini
  "lounge-sl-massage-chair", // Serene Lounge
  "lounge-360-massage-chair", // Serene 360
  "comfort-sl-massage-chair", // Serene Comfort
  "compression-system-konbest-9690k", // PulseWave Pro 6
  "pulsewave-glow-wireless-compression-boots-with-infrared-light", // PulseWave Glow
  "pulsewave-ease-air-compression-leg-massager", // PulseWave Ease
  "pulsewave-charge-rechargeable-air-compression-boots", // PulseWave Charge
  "pulsewave-recover-dj-m2001-air-compression-recovery-system", // old PulseWave Recover (DJ M2001); the name now belongs to the HIGHTOP unit
  "pulsewave-4-direct-air-compression-boots", // PulseWave 4 Direct
  "pulsewave-5-portable-air-compression-boots", // PulseWave 5
  "frostfire-joint-wrap", // Frostfire Joint Wrap
  "led-stand-gy-t320", // Luma Tower
  "led-lamp-focus", // Luma Spot
  "led-bracket-panel-mid", // Luma Panel
  "glide-flex-foldable-electric-wheelchair", // Glide Flex
  "glide-trek-1-electric-wheelchair", // Glide Trek 1
  "glide-trek-2-electric-wheelchair", // Glide Trek 2
  "glide-core-wheelchair", // Glide Core
  "glide-junior-pediatric-electric-wheelchair", // Glide Junior
  "rise-1-standing-wheelchair", // Rise 1
  "rise-2-standing-wheelchair", // Rise 2
  "rise-3-standing-wheelchair", // Rise 3
  // Round 2 (21 Nov 2026): not in the client's final sheet, or struck out in it.
  "arctic-pod-mini-cryotherapy-chamber", // Arctic Pod
  "serene-classic-massage-chair", // Serene Classic
  "led-mask-gy-bmh", // Luma Shell
  "led-mask-gy-106a", // Luma Shell 2
  "infrared-sauna-group-combination-mstar", // Halo Hybrid 3 (23 Nov 2026)
  // Round 3 (23 Nov 2026): compression boots trimmed to PulseWave Go, Recover and Max.
  "pulsewave-pro-8-air-compression-recovery-system-8-chamber", // PulseWave Pro 8
  "pulsewave-4-air-compression-boots-wireless-app-control", // PulseWave 4
  "pulsewave-4-plus-air-compression-boots", // PulseWave 4 Plus
  // 23 Nov 2026: Ember Wrap archived at the client's request.
  "sauna-blanket-rl301", // Ember Wrap
]);

/** True for a /products/<id> link whose product is hidden. */
export const isHiddenProductHref = (href: string) =>
  hiddenProductIds.has(href.match(/^\/products\/([^/?#]+)/)?.[1] ?? "");

/* ------------------------------------------------------------------ */
/* 5. Spotlight                                                        */
/* ------------------------------------------------------------------ */

export const spotlightSection = { eyebrow: "Spotlight" };

export const spotlight: SpotlightItem[] = [
  {
    productId: "hbot-double-cube-chamber",
    name: "Oxa Cube Duo Hyperbaric Oxygen Chamber",
    line: "A two-user, 2.0 ATA steel-cabin chamber with an integrated oxygen generator.",
    benefits: [
      "Two-user steel cabin rated 2.0 ATA, 2000 × 1800 × 1900 mm.",
      "Dual-screen touch control, intercom and a comfort interior.",
      "Installed and operated in line with local regulations by a trained operator.",
    ],
    media: {
      id: "spotlight-hbot",
      kind: "image",
      src: "/GreenPulse/oxa-cube-duo/oxa-cube-duo-3-real-use.webp",
      label: "Oxa Cube Duo Hyperbaric Oxygen Chamber",
      aspect: "4:5",
      alt: "Oxa Cube Duo hyperbaric oxygen chamber",
    },
  },
  {
    productId: "halo-2-infrared-sauna-2-person-full-spectrum",
    name: "Halo 2 Infrared Sauna",
    line: "Infrared warmth and red light for two.",
    benefits: [
      "Infrared heating panels, a red light heating tube and a red light therapy panel.",
      "Hemlock cabin, 120 × 90 × 190 cm, for two people.",
      "Touch controls with Bluetooth, FM, USB and AUX audio.",
    ],
    media: {
      id: "spotlight-infrared-sauna",
      kind: "image",
      src: "/GreenPulse/halo-2/halo-2-6-spotlight-loft.webp",
      label: "Halo 2 Infrared Sauna",
      aspect: "4:5",
      alt: "Halo 2 two-person infrared sauna in light wood, in a sunlit loft studio",
    },
  },
  {
    productId: "pulsewave-go-wireless-air-compression-boots",
    name: "PulseWave Go Wireless Compression Boots",
    line: "Cordless air-compression boots with Bluetooth-synchronised controllers.",
    benefits: [
      "Five overlapping chambers with 11 levels from 50 to 150 mmHg.",
      "On-boot LED controller: no tubes or cables.",
      "About 2.5 hours of use per charge.",
    ],
    media: {
      id: "spotlight-normatec",
      kind: "image",
      src: "/GreenPulse/pulsewave-go/pulsewave-go-6-spotlight.webp",
      label: "PulseWave Go Wireless Compression Boots",
      aspect: "4:5",
      alt: "Woman relaxing against a gym wall wearing PulseWave Go wireless compression boots",
    },
  },
];

/* ------------------------------------------------------------------ */
/* 6. Who we equip                                                     */
/* ------------------------------------------------------------------ */

export const audienceSection = {
  eyebrow: "Who we equip",
  title: "Who we equip.",
  line: "From single-room studios to hospitals and homecare.",
};

const audienceImage = (id: string, name: string, src?: string): MediaSlot => ({
  id: `audience-${id}`,
  kind: "image",
  src,
  label: `${name} — interior 4:5`,
  aspect: "4:5",
  alt: `${name} fitted with wellness equipment`,
});

export const audiences: Audience[] = [
  {
    id: "longevity",
    name: "Wellness & Longevity Centres",
    businessType: "Wellness/Longevity Centre",
    cta: { label: "Enquire", kind: "form" },
    image: audienceImage(
      "longevity",
      "Longevity centre",
      "/Target%20client/audience-longevity.webp",
    ),
  },
  {
    id: "hotel-spa",
    name: "Hotel Spas & Residential Wellness",
    businessType: "Hotel Spa",
    cta: { label: "Enquire", kind: "form" },
    image: audienceImage(
      "hotel-spa",
      "Hotel spa",
      "/Target%20client/audience-hotel.jpg",
    ),
  },
  {
    id: "gyms",
    name: "Premium Gyms & Sports Centres",
    businessType: "Gym/Sports Centre",
    cta: { label: "Enquire", kind: "form" },
    image: audienceImage(
      "gyms",
      "Premium gym recovery zone",
      "/Target%20client/audience-gyms.jpg",
    ),
  },
  {
    id: "physio",
    name: "Physio & Chiropractic Clinics",
    businessType: "Physio/Chiro Clinic",
    cta: { label: "Enquire", kind: "form" },
    image: audienceImage(
      "physio",
      "Physio clinic",
      "/Target%20client/audience-physio.jpg",
    ),
  },
  {
    id: "senior-living",
    name: "Senior Living",
    businessType: "Senior Living",
    cta: { label: "Enquire", kind: "form" },
    image: audienceImage(
      "senior-living",
      "Senior living residence",
      "/Target%20client/audience-seniorliving.jpg",
    ),
  },
  {
    id: "hospitals",
    name: "Hospitals & Homecare",
    businessType: "Hospital/Clinic",
    cta: { label: "Rental enquiry", kind: "rental" },
    image: audienceImage(
      "hospitals",
      "Hospital / homecare room",
      "/Target%20client/audience-hospital.jpg",
    ),
  },
];

/* ------------------------------------------------------------------ */
/* 7. How we work                                                      */
/* ------------------------------------------------------------------ */

export const processSection = {
  eyebrow: "How we work",
  title: "From first call to first session.",
  line: "One partner from the first conversation to your opening day.",
};

export const steps: Step[] = [
  { number: "01", title: "Consult", line: "We map your space, clients and goals first." },
  { number: "02", title: "Design", line: "A layout and product shortlist matched to your space and budget." },
  { number: "03", title: "Equip", line: "Your products, a clear quote pack and a delivery plan." },
  { number: "04", title: "Install & Train", line: "On-site installation and hands-on team training." },
  { number: "05", title: "Launch", line: "Session menu, opening content and one number to call." },
];

/* ------------------------------------------------------------------ */
/* 8. Recovery suite packages                                          */
/* ------------------------------------------------------------------ */

export const packagesSection = {
  eyebrow: "Recovery suites",
  title: "Recovery suites, bundled.",
  line: "Starting points for a complete recovery floor — every suite is tailored.",
  cta: "Get a quote",
  allLink: "Explore all 9 combos",
};
// Combos themselves live in data/combos.ts


/* ------------------------------------------------------------------ */
/* 9. Experience it                                                    */
/* ------------------------------------------------------------------ */

export const experience = {
  eyebrow: "Experience it",
  title: "Our experience store is coming soon.",
  line: "A dedicated space to try the equipment first-hand before you commit.",
  event: "Experience Store — opening soon",
  cta: { label: "Book a Demo", href: "/contact" },
  video: {
    id: "experience-loop",
    kind: "video",
    label: "Experience — showroom / expo walk-through 21:9",
    aspect: "21:9",
    alt: "Visitors trying wellness equipment at a showroom",
    duration: "15–25s loop",
  } satisfies MediaSlot,
};

/* ------------------------------------------------------------------ */
/* 11. Enquiry form                                                    */
/* ------------------------------------------------------------------ */

export const enquiry = {
  eyebrow: "Enquire",
  title: "Tell us what you're building.",
  line: "Share a few details about your space and our team will get in touch to plan the right setup.",
  submit: "Submit enquiry",
  success: {
    title: "Thank you for your submission.",
    line: "Our team will contact you soon.",
  },
  businessTypes: [
    "Wellness/Longevity Centre",
    "Hotel Spa",
    "Gym/Sports Centre",
    "Physio/Chiro Clinic",
    "Senior Living",
    "Hospital/Clinic",
    "Homecare",
    "Individual",
  ] satisfies BusinessType[],
  /** Label used for the "Package" chip */
  packageLabel: "Package",
  nextSteps: [
    { title: "We review your space", line: "Your space, clients and goals, first." },
    { title: "You get a shortlist", line: "Equipment matched to your use case and budget." },
    { title: "We handle the rest", line: "Import, installation, training and service." },
  ],
};

/* ------------------------------------------------------------------ */
/* 12. Footer                                                          */
/* ------------------------------------------------------------------ */

export const footer = {
  disclaimer:
    "Wellness equipment for general wellbeing. Not intended to diagnose, treat or cure any condition.",
};
