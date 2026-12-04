export const homepageSections = [
  ["hero", "Hero banner"], ["storyCarousel", "Story carousel"], ["problem", "The sugar problem"],
  ["nature", "Nature’s solution"], ["craft", "The craft"], ["spotlights", "Product and offer spotlights"], ["collection", "Collection"],
  ["philosophy", "Our philosophy"], ["slowSweetness", "Slow sweetness"], ["founder", "Founder story"],
  ["rituals", "Everyday rituals"], ["journal", "From the journal"], ["customSections", "Custom sections"],
  ["whyZucero", "Why Zucero exists"], ["reviews", "Customer reviews"], ["launchList", "Launch list"],
] as const;

export type HomepageSection = typeof homepageSections[number][0];
export type HomepageSectionSetting = { id: HomepageSection; enabled: boolean };
export const defaultHomepageSections: HomepageSectionSetting[] = homepageSections.map(([id]) => ({ id, enabled: true }));

export type HomepageSpotlight = {
  id: string;
  enabled: boolean;
  productSlug: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  buttonLabel: string;
  href: string;
};

export type SiteLink = { label: string; href: string };
export type FooterGroup = { id: string; title: string; links: SiteLink[] };
export type EditorialPage = {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  body: string;
  image: string;
  imageAlt: string;
  visible: boolean;
  showInHeader: boolean;
  showInFooter: boolean;
};
export type JournalArticle = Omit<EditorialPage, "showInHeader" | "showInFooter"> & {
  featured: boolean;
  featuredImage: string;
};
export type JournalContent = { title: string; eyebrow: string; intro: string; articles: JournalArticle[] };
export type HomepageEditorial = {
  craftCaption: string;
  craftBody: string;
  craftSteps: { title: string; body: string }[];
  slowTitle: string;
  slowBody: string;
  slowCaptionLabel: string;
  slowCaption: string;
  ritualsTitle: string;
  ritualsHeading: string;
  rituals: { title: string; body: string; label: string; href: string }[];
  journalHeading: string;
  founderHeading: string;
  founderLink: string;
};

export const defaultFooterGroups: FooterGroup[] = [
  { id: "explore", title: "Explore", links: [
    { href: "/products", label: "Products" }, { href: "/#process", label: "Our process" },
    { href: "/our-story", label: "Our story" }, { href: "/journal", label: "Journal" },
    { href: "/guides/desi-khand", label: "Desi Khand guide" }, { href: "/guides/sugar-alternatives", label: "Sugar alternatives guide" },
  ] },
  { id: "help", title: "Help", links: [
    { href: "/account/orders", label: "Track order" }, { href: "/shipping", label: "Shipping" },
    { href: "/returns", label: "Returns" }, { href: "/contact", label: "Contact" },
  ] },
  { id: "legal", title: "Legal", links: [
    { href: "/privacy", label: "Privacy" }, { href: "/terms", label: "Terms" }, { href: "/refunds", label: "Refund policy" },
  ] },
];

export const defaultJournal: JournalContent = {
  eyebrow: "Zucero Journal",
  title: "Stories worth\nslowing down for.",
  intro: "Notes on taste, craft and the small rituals of everyday life.",
  articles: [
    {
      id: "morning-tea", slug: "morning-tea", title: "The Ritual of Morning Tea", eyebrow: "Rituals",
      description: "A slower beginning, one cup at a time.",
      image: "/images/slow_sweetness.webp", featuredImage: "/images/morning-tea-ritual-v2.png",
      imageAlt: "A quiet morning tea ritual", visible: true, featured: true,
      body: "Before the messages and the rush, there is the kettle. A cup of tea creates a small space between waking and doing. The water warms, the leaves open, and the kitchen begins to feel like the start of a day.\n\nSweeten thoughtfully. A little khand brings its own character; a mishri crystal invites you to wait as it dissolves. Taste before adding more. The ritual is not about how much sweetness you use, but the attention you give to an ordinary moment.\n\nKeep your favourite cup close. Leave the phone aside for a minute. Let the first sip be enough.",
    },
    {
      id: "the-craft", slug: "the-craft", title: "The Hands Behind the Craft", eyebrow: "Heritage",
      description: "On the value of patience and traditional sugar-making.",
      image: "/images/journal_editorial.webp", featuredImage: "",
      imageAlt: "An editorial view of traditional sweetness", visible: true, featured: true,
      body: "Traditional ingredients carry more than a name. They carry a way of noticing: the texture of a crystal, the colour of a batch, the point at which an ingredient tastes ready.\n\nAt Zucero, the story of craft begins with questions. What went into this product? How was it made? How should it be stored and enjoyed? Clear answers matter more than grand promises.\n\nOur journal is a place for that curiosity. As the brand grows, we look forward to sharing documented stories from the people and processes behind the collection.",
    },
  ],
};

export const defaultHomepageEditorial: HomepageEditorial = {
  craftCaption: "Good\ntakes\ntime.",
  craftBody: [
    "Our Khand begins with fresh sugarcane juice and is prepared using time-honoured methods. Rather than using artificial techniques simply to accelerate the process, we let our Khand dry naturally under the sun — allowing time and nature to do their work while helping preserve its natural character and naturally occurring constituents.",
    "Traditionally, our Khand is also prepared in iron vessels, a craft practice that can contribute to its naturally occurring iron content.",
    "And then there is our Mishri.",
    "An ancient technique where countless fine threads are carefully woven and positioned to encourage the slow formation of beautiful crystals. A process so intricate and precise, it feels almost like ancient Indian nanotechnology — where geometry, patience and nature come together.",
    "No shortcuts.\nNo unnecessary intervention.",
    "Just sugarcane, time, tradition and craft.",
    "Because purity isn’t created at the end.\nIt is protected from the beginning.",
    "ZUCERO\nThe Good Sugar",
  ].join("\n\n"),
  craftSteps: [
    {title: "Source", body: "Good begins at the source — with carefully selected sugarcane, chosen for its natural character and quality."},
    {title: "Purify", body: "Traditionally clarified using natural ingredients to remove unwanted impurities while preserving its natural character."},
    {title: "Crystallise", body: "Slowly transformed into crystals through the art of traditional craftsmanship."},
    {title: "Deliver", body: "Carefully packed and prepared to bring Zucero to your home."},
  ],
  slowTitle: "Slow Sweetness",
  slowBody: "There is something that happens when Mishri dissolves slowly in hot water. You wait for it. That waiting is the ritual. Not the sugar itself, but what it asks of you.",
  slowCaptionLabel: "Everyday ritual",
  slowCaption: "Let sweetness\nunfold slowly.",
  ritualsTitle: "Everyday Rituals",
  ritualsHeading: "Small moments,\nmade meaningful.",
  rituals: [
    {title: "Morning chai", body: "Stir a spoon of khand into strong cardamom tea. Start small and sweeten to your taste.", href: "/products/desi-khand", label: "Meet Khand"},
    {title: "After-dinner pause", body: "Let a mishri crystal dissolve slowly beside a cup of warm water. Make a little room for the pause.", href: "/products/dhage-wali-mishri", label: "Meet Mishri"},
    {title: "Slow baking", body: "Bring khand into cakes, puddings and time-honoured Indian sweets. Familiar ingredients, considered moments.", href: "/products/desi-khand", label: "Bake with Khand"},
  ],
  journalHeading: "From the Journal",
  founderHeading: "The Founder’s Point of View",
  founderLink: "Read the founder’s story",
};

export const founderHomepageParagraphs = [
  "She believes one thing deeply:",
  "A good brand is not built by marketing alone. It is built by a good product, and strengthened by trust earned over time.",
  "Marketing has the power to shape perceptions, influence choices and bring products into our homes. But that power comes with a responsibility.",
  "If marketing can make us notice what is in front of us, why not use it to bring attention to the good that often remains unseen?",
  "Zucero was born from this thought.",
  "There are still beautifully crafted, naturally made products rooted in traditional wisdom — products whose goodness has existed for generations, but whose stories have remained largely untold.",
  "We wanted to bring those products into the light.",
  "Not by making bigger promises.\nNot by creating unnecessary noise.\nBut by making people more aware of what they choose.",
  "Because when you know where something comes from, how it is made, and what goes into it, you can make a better choice — for yourself, for your family, and for the people you love.",
  "Zucero exists to make good more visible.",
  "ZUCERO\nTHE GOOD SUGAR",
];

export function orderedHomepageSections(saved?: HomepageSectionSetting[]): HomepageSectionSetting[] {
  const known = new Map(defaultHomepageSections.map((entry) => [entry.id, entry]));
  const result: HomepageSectionSetting[] = [];
  if (Array.isArray(saved)) {
    for (const entry of saved) {
      if (!known.delete(entry?.id)) continue;
      result.push({ id: entry.id, enabled: entry.enabled !== false });
    }
  }
  return [...result, ...known.values()];
}

export const metadataPages = [
  ["/", "Homepage"], ["/products", "Collection"], ["/our-story", "Our story"],
  ["/journal", "Journal"], ["/contact", "Contact"], ["/shipping", "Shipping"],
  ["/returns", "Returns"], ["/refunds", "Refunds"], ["/privacy", "Privacy"], ["/terms", "Terms"],
  ["/guides/desi-khand", "Desi Khand guide"], ["/guides/sugar-alternatives", "Sugar alternatives guide"],
] as const;
export type PageMetadataOverride = { title: string; description: string; image: string };
