import type { StaticImageData } from "next/image";

import yogaShala from "@/assets/images/home/yoga-shala.jpg";
import dutchdecoHouse from "@/assets/images/home/dutchdeco-house.jpg";
import terrace from "@/assets/images/home/gallery-1.jpg";
import shalaSunset from "@/assets/images/home/gallery-2.jpg";
import jungleGymPool from "@/assets/images/home/jungle-gym-pool.jpg";
import jungleHuts from "@/assets/images/home/jungle-huts.jpg";
import dutchdeco1 from "@/assets/images/rooms/dutchdeco-1.jpg";
import dutchdeco2 from "@/assets/images/rooms/dutchdeco-2.jpg";
import groupFood from "@/assets/images/restaurant/group-food.jpg";
import foodFrame from "@/assets/images/restaurant/food-frame.jpg";
import sunsetYoga from "@/assets/images/training/sunset-yoga.jpg";
import poolUnderwater from "@/assets/images/training/pool-underwater.jpg";
import massageView from "@/assets/images/therapies/massage-view.jpg";
import oxygenotherapy from "@/assets/images/therapies/oxygenotherapy.jpg";
import meridian from "@/assets/images/therapies/meridian.jpg";
import deepTissue from "@/assets/images/therapies/deep-tissue.jpg";
import workshopShala from "@/assets/images/workshops/yoga-view.jpg";
import neckShoulder from "@/assets/images/workshops/neck-shoulder.jpg";
import happyHips from "@/assets/images/workshops/happy-hips.jpg";
import blissOfBalance from "@/assets/images/workshops/bliss-of-balance.jpg";
import beyondBreathwork from "@/assets/images/workshops/beyond-breathwork.jpg";
import yinTcm from "@/assets/images/workshops/yin-tcm.jpg";
import yttPoster from "@/assets/images/yin-ytt/video-poster.jpg";
import circleClass from "@/assets/images/yin-ytt/circle-class.jpg";
import graduates from "@/assets/images/yin-ytt/graduates.jpg";
import namaste from "@/assets/images/yin-ytt/namaste.jpg";
import rockMeditation from "@/assets/images/yin-ytt/rock-meditation.jpg";
import petalsPose from "@/assets/images/yin-ytt/petals-pose.jpg";
import oceanDeck from "@/assets/images/yin-ytt/ocean-deck.jpg";
import yacep from "@/assets/images/yin-ytt/yacep.png";
import agungEruption from "@/assets/images/blog/pufferfish-art.jpg";
import oceanRoots from "@/assets/images/blog/ocean-roots.jpg";
import oceanRootsSymbol from "@/assets/images/blog/ocean-roots-2.jpg";
import oceanRootsBanner from "@/assets/images/blog/ocean-roots-3.jpg";

/** `focus` is a CSS object-position, for photos whose subject isn't centred. */
export type Pic = { src: StaticImageData; alt: string; focus?: string };

export const images = {
  yogaShala: { src: yogaShala, alt: "Open-air bamboo yoga shala overlooking Mount Agung and the ocean" },
  dutchdecoHouse: { src: dutchdecoHouse, alt: "Antique wooden Dutchdeco house in the garden at Blue Earth Village" },
  terrace: { src: terrace, alt: "Restaurant terrace with ocean views at Blue Earth Village, Amed" },
  shalaSunset: { src: shalaSunset, alt: "Yoga practice in the bamboo shala at sunset" },
  jungleGymPool: { src: jungleGymPool, alt: "Bamboo jungle gym dome beside the 25 m training pool" },
  jungleHuts: { src: jungleHuts, alt: "Thatched jungle huts surrounded by tropical garden" },
  dutchdeco1: { src: dutchdeco1, alt: "Canopy bed under a white mosquito net in Dutchdeco 1", focus: "50% 85%" },
  dutchdeco2: { src: dutchdeco2, alt: "Bright Dutchdeco 2 bedroom with orange curtains and colonial wood windows" },
  groupFood: { src: groupFood, alt: "Friends sharing pizza and salads around a table in the restaurant" },
  foodFrame: { src: foodFrame, alt: "Homemade dishes served on a wooden table at the Blue Earth restaurant" },
  sunsetYoga: { src: sunsetYoga, alt: "Sunset yoga facing Mount Agung" },
  poolUnderwater: { src: poolUnderwater, alt: "Freediver gliding along the lanes of the training pool" },
  massageView: { src: massageView, alt: "Massage table facing an open window onto the garden and Mount Agung" },
  oxygenotherapy: { src: oxygenotherapy, alt: "Hydrofacial oxygen treatment on a relaxed guest" },
  meridian: { src: meridian, alt: "Acupuncture needle placed during a Meridian therapy session" },
  deepTissue: { src: deepTissue, alt: "Therapist giving a deep-tissue forearm massage", focus: "60% 30%" },
  workshopShala: { src: workshopShala, alt: "The bamboo yoga shala opening onto Mount Agung" },
  breathworkGroup: { src: beyondBreathwork, alt: "Group standing in the bamboo shala during a breathwork workshop" },
  yttPoster: { src: yttPoster, alt: "Yin yoga practice in a calm, green studio" },
  circleClass: { src: circleClass, alt: "Yin yoga class seated in a circle" },
  graduates: { src: graduates, alt: "Yoga teacher training graduates celebrating together" },
  namaste: { src: namaste, alt: "Students in prayer pose during a yin yoga session" },
  rockMeditation: { src: rockMeditation, alt: "Meditating on the rocks by the ocean" },
  petalsPose: { src: petalsPose, alt: "Child's pose on a floor scattered with flower petals" },
  oceanDeck: { src: oceanDeck, alt: "Meditation on an ocean-view yoga deck" },
  yacep: { src: yacep, alt: "Yoga Alliance Continuing Education Provider (YACEP) seal" },
  agungEruption: { src: agungEruption, alt: "Mount Agung erupting in 2017, seen from the Blue Earth Village shala" },
  oceanRoots: { src: oceanRoots, alt: "Ocean Roots Festival artwork of Mount Agung over the sea" },
  oceanRootsSymbol: { src: oceanRootsSymbol, alt: "Tri Hita Karana symbol" },
  oceanRootsBanner: { src: oceanRootsBanner, alt: "Ocean Roots Festival, Amed, 7–13 July" },
} satisfies Record<string, Pic>;

export const contact = {
  whatsapp: "6285810975990",
  whatsappDisplay: "+62 858-1097-5990",
  yttWhatsapp: "6282322690369",
  yttWhatsappDisplay: "+62 823-2269-0369",
  instagram: "https://www.instagram.com/blueearthvillage/",
  facebook: "https://www.facebook.com/blueearthvillage",
  location: "Amed, Bali, Indonesia",
};

export function waLink(text?: string, phone: string = contact.whatsapp) {
  return `https://wa.me/${phone}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const nav = [
  { href: "/rooms", label: "Rooms" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/training", label: "Yoga" },
  { href: "/therapies", label: "Therapies" },
  { href: "/workshops", label: "Workshops" },
  { href: "/yin-ytt", label: "Yin YTT" },
  { href: "/blog", label: "Blog" },
];

export const home = {
  tagline: "An evolving space of connection for nature lovers, freedivers, and students of the mind-body connection.",
  about: {
    lead: "A place full of heart and story, set between sea and volcano.",
    body: "Built with respect for local culture, and open through eruptions, quakes and pandemics for our community, freedivers and yogis.",
  },
  facts: [
    { value: "2010", label: "Rooted in Amed" },
    { value: "25m", label: "Ocean-view pool" },
    { value: "100", label: "Meditation seats" },
  ],
  activities: [
    { title: "Daily Yoga", text: "Ground yourself in nature.", href: "/training" },
    { title: "Freediving", text: "Explore the ocean on one breath.", href: "/training" },
    { title: "Breathwork", text: "Energize, heal and reset.", href: "/workshops" },
    { title: "Workshops", text: "Learn and grow with experts.", href: "/workshops" },
    { title: "Sauna & Recovery", text: "Relax, detox and recharge.", href: waLink("Hi Blue Earth Village! I'd like to know about the sauna.") },
    { title: "Cold Immersion", text: "Build resilience and focus.", href: waLink("Hi Blue Earth Village! I'd like to know about cold immersion.") },
  ],
  review: {
    quote: "We only planned to stay for a coffee and juice but stayed for about 6 hours! The view was just so incredible all day and through to sunset.",
    author: "Ryan",
  },
};

export const rooms: { name: string; image: Pic; text: string }[] = [
  {
    name: "Dutchdeco 1",
    image: images.dutchdeco1,
    text: "Canopy bed, handmade details and a calm, cool palette.",
  },
  {
    name: "Dutchdeco 2",
    image: images.dutchdeco2,
    text: "Colonial wood, bright linens and a sunny garden outlook.",
  },
];

export const stayIncludes = ["Daily yoga", "25m ocean-view pool", "Jungle gym", "High-speed Wi-Fi", "Housekeeping"];

export const restaurant = {
  intro: "Homemade food, a community vibe and incredible views of Agung.",
  hub: "Travelers, locals and expats put down the phone, mingle, play games or read a book.",
  promises: ["No MSG", "No palm oil", "Vegetarian & vegan", "Games & books", "Views of Agung"],
  menus: [
    {
      title: "Restaurant menu",
      text: "Fresh, natural ingredients — prepared without MSG or palm oil.",
      href: "/docs/restaurant-menu.pdf",
      pages: 11,
    },
    {
      title: "Breakfast menu",
      text: "Fresh, wholesome mornings with options for every taste.",
      href: "/docs/breakfast-menu.pdf",
      pages: 2,
    },
  ],
};

export const training = {
  facts: [
    { value: "35", label: "Yoga mats in the shala" },
    { value: "100", label: "Meditation seats" },
    { value: "25m", label: "Pool aligned with Agung" },
  ],
  spaces: [
    {
      title: "Yoga Shala",
      image: images.sunsetYoga,
      lead: "Open-air bamboo and recycled Ulin wood, raised for views of Mount Agung and the ocean.",
      points: ["Daily classes, all levels", "Experienced teachers", "Weekly schedule on Instagram"],
      links: [
        { label: "Class schedule", href: "https://www.instagram.com/blueearthvillage/", external: true },
        { label: "Details (PDF)", href: "/docs/training.pdf", external: true },
      ],
    },
    {
      title: "Jungle Gym",
      image: images.jungleGymPool,
      lead: "A fully bamboo-built space for functional movement, a short walk from the shala.",
      points: ["Open at all times", "Strength, mobility, conditioning", "Self-guided, at your own pace"],
      links: [],
    },
    {
      title: "Training Pool",
      image: images.poolUnderwater,
      lead: "25 metres aligned with sacred Mount Agung — for laps, freediving and breath training.",
      points: ["Self-guided sessions", "Private training with Apneista", "Apneista students & guests only"],
      links: [],
    },
  ],
};

export const therapies = [
  {
    title: "Skin Care",
    text: "A luxurious facial — ultimate hydration with our hydrofacial treatments.",
    image: images.oxygenotherapy,
    href: "/docs/skin-care.pdf",
  },
  {
    title: "Bodywork",
    text: "Neuromuscular, cupping and Meridian therapy by our expert practitioner.",
    image: images.meridian,
    href: "/docs/therapies.pdf",
  },
  {
    title: "Treatments",
    text: "Relaxing spa rituals to rejuvenate body, mind and spirit.",
    image: images.massageView,
    href: "/docs/treatments.pdf",
  },
];

export const workshops = {
  intro: "Fresh practices every week — from Yin Yoga and meditation to breathwork. Open to every level.",
  items: [
    {
      title: "Deep Flow Yoga Lab: Neck & Shoulder Release",
      image: { src: neckShoulder, alt: "Yogi folding forward with one arm raised on the shala deck" },
      text: "Release tension, restore mobility and posture through the upper body.",
      points: ["Dynamic flows & deep stretches", "Breathwork & meditation"],
    },
    {
      title: "Deep Flow Yoga Lab: Happy Hips",
      image: { src: happyHips, alt: "Smiling yogi in a wide-leg split on the shala deck" },
      text: "Unlock hip mobility, flexibility and strength — on and off the mat.",
      points: ["Hip & lumbar insight", "Pranayama & meditation"],
    },
    {
      title: "The Bliss of Balance",
      image: { src: blissOfBalance, alt: "Seated meditation with one hand on the heart and one on the belly", focus: "50% 30%" },
      text: "Yin Yang yoga, pranayama and meditation for harmony of body and mind.",
      points: ["Yin Yang philosophy", "Controlled breathing"],
    },
    {
      title: "Beyond Breathwork",
      image: images.breathworkGroup,
      text: "Bandhas, bio-rhythms and breathplay for resilience and mental clarity.",
      points: ["Nervous-system regulation", "Science of the breath"],
    },
    {
      title: "Yin Yoga & Traditional Chinese Medicine",
      image: { src: yinTcm, alt: "Butterfly pose seen from above during a Yin Yoga session", focus: "50% 25%" },
      text: "Deep asana, pranayama and acupressure along the meridians, ending in sound meditation.",
      points: ["Five-element balance", "Hands-on adjustments"],
    },
  ] satisfies { title: string; image: Pic; text: string; points: string[] }[],
};

export const yinYtt = {
  title: "Yin Yoga Teacher Training",
  subtitle: "65 hours · 7 days · Amed, Bali",
  lead: "Slow down, reconnect and deepen your awareness of body and mind.",
  // The current intake. Every date on the site reads from here; once `end` has passed,
  // the site switches to "next dates coming soon" until new dates are set.
  start: "2026-04-19",
  end: "2026-04-25",
  price: "$950",
  earlyBird: "$850",
  about:
    "Somatic Yin Yoga that blends functional anatomy, mindfulness and energetic practice — science and spirit — so you can hold a safe, healing space for yourself and others.",
  audiences: [
    { title: "Yogis & teachers", text: "Teach Yin with compassion, clarity and authenticity.", image: images.circleClass },
    { title: "Divers & freedivers", text: "Sharpen breath control, focus and calm underwater.", image: images.rockMeditation },
    { title: "Seekers of stillness", text: "A journey inward through presence and surrender.", image: images.petalsPose },
  ],
  curriculum: [
    "Yin Yoga philosophy & principles",
    "Somatic awareness & embodied movement",
    "Functional anatomy & fascia",
    "Yin & Yang balance",
    "Nervous-system regulation & emotional release",
    "Meditation, breathwork & mindfulness",
    "Energetic awareness & self-healing",
    "Teaching, sequencing & holding space",
  ],
  schedule: [
    { time: "8:00 – 10:00", item: "Morning practice" },
    { time: "10:00 – 11:30", item: "Breakfast & reflection" },
    { time: "11:30 – 13:30", item: "Theory & teaching methodology" },
    { time: "13:30 – 15:00", item: "Lunch break" },
    { time: "15:00 – 17:30", item: "Afternoon practice" },
  ],
  certification:
    "A 65-hour Yoga Alliance Continuing Education (YACEP) certificate — counts toward RYT hours, or take it as a deep personal immersion.",
  teacher: {
    name: "Alicia Casillas",
    role: "Reiki Master · E-RYT 500 · International facilitator",
    text: "Over 20 years of experience guiding yoga, meditation and energy work.",
  },
};

const bali = (day: string, time: string) => new Date(`${day}T${time}+08:00`);

/** Whether the intake in `yinYtt` is still ahead. Pages are rebuilt daily (see app/layout.tsx), so this stays current. */
export function yttUpcoming(now = new Date()) {
  return now <= bali(yinYtt.end, "23:59:59");
}

/** e.g. "April 19 – 25, 2026", or "Next dates coming soon" once the intake is over. */
export function yttDates() {
  if (!yttUpcoming()) return "Next dates coming soon";
  const fmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "Asia/Makassar" });
  return fmt.formatRange(bali(yinYtt.start, "12:00:00"), bali(yinYtt.end, "12:00:00"));
}
