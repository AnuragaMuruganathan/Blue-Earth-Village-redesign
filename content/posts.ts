import { images, type Pic } from "./site";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "img"; image: Pic; caption?: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  cover: Pic;
  coverCaption?: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "ocean-roots-festival-resilience-in-crazy-times",
    title: "Ocean Roots Festival – Resilience in Crazy Times",
    excerpt: "Seven days of freediving, music, movement and nature advocacy on the coast of Amed.",
    date: "2025-05-30",
    readTime: "3 min read",
    cover: images.oceanRoots,
    body: [
      {
        type: "p",
        text: "To celebrate our continued survival of volcano eruptions, earthquakes, pandemics and freak weather we invite you to the Ocean Roots Festival.",
      },
      { type: "img", image: images.oceanRootsBanner },
      { type: "h2", text: "A celebration of connection, creativity, and community on the coast of Amed, Bali" },
      {
        type: "p",
        text: "Nestled between the mountains and the sea in East Bali, Ocean Roots Festival is a grounded, but heartfelt gathering born from a love of the ocean and a commitment to exploring the art and science of resilience, a mixture of free, donation based and ticketed events and experiences.",
      },
      {
        type: "p",
        text: "Over the course of seven vibrant days, we weave together mind/body practices, freediving, music, movement, storytelling, and nature advocacy, creating a space for deeper connection: to ourselves, to each other, and to the Earth we share.",
      },
      { type: "h2", text: "Inspired by Balinese Wisdom: Tri Hita Karana" },
      {
        type: "p",
        text: "At the core of the festival is the Balinese philosophy of Tri Hita Karana, meaning “the three causes of well-being.” It teaches that true harmony is found by nurturing balance in three essential relationships:",
      },
      {
        type: "ul",
        items: [
          "Parahyangan – Harmony with the divine, spirit, or deeper self",
          "Pawongan – Harmony among people and community",
          "Palemahan – Harmony with nature and the environment",
        ],
      },
      { type: "img", image: images.oceanRootsSymbol },
      {
        type: "p",
        text: "Each part of our program reflects this sacred triad, turning these timeless teachings into living, breathing experiences for all who attend.",
      },
      { type: "h2", text: "Connection to Self (Parahyangan)" },
      {
        type: "ul",
        items: [
          "Freediving technique & apnea awareness",
          "Yoga & guided meditation sessions",
          "Pranayama, somatics & nervous system tools",
          "Cold immersion and resilience training",
          "Experiential workshops on breath, mindset, and inner balance",
          "…and more",
        ],
      },
      { type: "h2", text: "Connection to Others (Pawongan)" },
      {
        type: "p",
        text: "We believe that healing and resilience are amplified in community. Ocean Roots offers a rich tapestry of opportunities to connect, express, and celebrate with others — without pressure, and often without words. These moments of shared joy and creative collaboration are central to the experience:",
      },
      {
        type: "ul",
        items: [
          "Contact dance, free movement & mermaiding",
          "Live acoustic & electronic music, mantra circles, and DJ sets",
          "Storytelling, spoken word, and group voicework",
          "Communal dinners, swap markets",
          "Group dives, coastal adventures & playful gatherings",
          "…and more",
        ],
      },
      { type: "h2", text: "Connection to Nature & Purpose (Palemahan)" },
      {
        type: "ul",
        items: [
          "Interactive workshops on ocean and land protection",
          "Film screenings, beach cleanups",
          "Community-built eco and swap market for pre-loved goods",
          "Collaborations with grassroots initiatives, including: Peduli Alam (plastic & waste reduction), Arka Kinari (climate artivism & music on the sea), Mudfish (eco-literacy for kids), Ocean Prosperity (marine protection), Blue School & Ocean Gardener",
          "…and more to come",
        ],
      },
      { type: "h2", text: "Special Guests: Arka Kinari & Filastine + Nova" },
      {
        type: "p",
        text: "This year, we’re honored to host Filastine & Nova, the minds behind Arka Kinari — a sailing, music, and climate storytelling project that’s inspiring coastal communities across Indonesia and beyond. Their performance is more than entertainment: it’s a multisensory call to action for a more resilient, interconnected world.",
      },
      { type: "h2", text: "Come Join Us" },
      {
        type: "p",
        text: "Come as you are and leave feeling nourished, inspired, and connected. Follow us on Instagram @blueearthvillage — learn more or get involved: +62 821-4511-1416.",
      },
    ],
  },
  {
    slug: "blue-earth-village-freediving-resilience-and-pufferfish-art",
    title: "Blue Earth Village: Freediving, Resilience, and Pufferfish Art",
    excerpt: "How a freediving family, Ibu Wayan and a volcano shaped a place to breathe and connect.",
    date: "2025-05-20",
    readTime: "2 min read",
    cover: images.agungEruption,
    coverCaption: "Mount Agung erupting, seen from Blue Earth Village, 2017",
    body: [
      {
        type: "p",
        text: "Blue Earth Village in Amed, Bali wasn’t born from a master plan or glossy investor pitch. It emerged organically — the result of the Apneista Freediving family joining forces with Ibu Wayan, a resilient local woman with a passion for food and hospitality. It has always been brutally under-financed. For two years, a wealthy investor effectively held the project to ransom, only to pull out after deciding the return on investment wasn’t fast enough. We survived by pooling our savings and taking on the design and supervision of the building work ourselves, working only with local daily workers.",
      },
      {
        type: "p",
        text: "The project came to life during a time of great upheaval, when Mount Agung shook the island awake in late 2017. As ash clouded the skies and tourism disappeared overnight, many chose to flee. But we stayed — Amed has been our home since 2010. We kept building, fingers crossed, and slowly transformed our space into a place to breathe, to connect, and to remind each other that community matters more than chaos or competition.",
      },
      {
        type: "p",
        text: "Our logo is a nod to one of nature’s most unlikely artists: the Japanese pufferfish. This tiny creature spends 24 hours carving intricate mandalas in the sand to attract a mate — delicate masterpieces that are soon washed away by the tides. It felt like the perfect metaphor for our project: a labor of love, shaped with care and vulnerability, knowing the forces of nature may one day sweep it clean. You can witness this remarkable artist in action in David Attenborough’s stunning documentary.",
      },
      {
        type: "p",
        text: "It’s a reminder of the beauty in impermanence — to pour your heart into something fleeting, to create because the act of creating is meaningful in itself. That’s the philosophy we try to live by.",
      },
      {
        type: "p",
        text: "We’ve always shared a deep synergy with Apneista and the global freediving community. In fact, we built a 25-meter, 2-meter-deep pool from old shipping containers, right here on site. Since then, we’ve welcomed everyone from world-class freedivers to curious beginners — all drawn by Amed’s easy-access coral reefs, shipwrecks, and rich marine life. Blue Earth has become their unofficial clubhouse: a place to train, share knowledge and celebrate love of the deep blue. But freediving isn’t just about depth — it’s about presence. About slowing down. About surrendering.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
