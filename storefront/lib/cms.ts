import { publishedGuideDefaults } from "@/lib/guide-content";
import { defaultFooterGroups, defaultHomepageEditorial, defaultHomepageSections, defaultJournal, founderHomepageParagraphs, orderedHomepageSections, type EditorialPage, type FooterGroup, type HomepageEditorial, type HomepageSectionSetting, type HomepageSpotlight, type JournalContent, type PageMetadataOverride } from "@/lib/site-content";
import type { Product, ProductVariant } from "@/lib/catalog";
export type { Product, ProductVariant };
import { products as defaultProducts } from "@/lib/catalog";
import { supabaseAdmin } from "@/lib/supabase-admin";

export type CMSSectionBlock = {
  heading: string;
  content: string;
};

export type CMSFAQItem = {
  question: string;
  answer: string;
};

export type CMSNavLink = {
  label: string;
  href: string;
};

export type CMSHighlight = {
  title: string;
  description: string;
};

export type CMSStoryCarouselItem = {
  id: string;
  image: string;
  title: string;
  copy: string;
  href: string;
  alt: string;
};

export type CMSCustomHomepageSection = {
  id: string;
  enabled: boolean;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imagePosition: "left" | "right" | "top" | "bottom" | "none";
  textAlign: "left" | "center" | "right";
  theme: "light" | "dark" | "green";
};

export type CMSSectionLayout = {
  customAlignment?: boolean;
  textAlign: "left" | "center" | "right";
  image: string;
  imageAlt: string;
  imagePosition: "left" | "right" | "top" | "bottom" | "none";
  contentMaxWidthPx?: number;
  minHeightPx?: number;
  paddingTopPx?: number;
  paddingBottomPx?: number;
  paddingInlinePx?: number;
  imageWidthPx?: number;
  imageHeightPx?: number;
};

export type CMSLayoutSizing = {
  sectionPaddingYPx: number;
  sectionPaddingXPx: number;
  contentMaxWidthPx: number;
  cardPaddingPx: number;
  cardRadiusPx: number;
  cardGapPx: number;
  cardMinWidthPx: number;
  cardMinHeightPx: number;
  cardImageHeightPx: number;
  carouselCardWidthPx: number;
  carouselCardHeightPx: number;
};

export type CMSUploadedFont = {
  id: string;
  name: string;
  url: string;
  format: "woff2" | "woff" | "ttf" | "otf";
};

export type CMSTypography = {
  bodyFont: string;
  headingFont: string;
  accentFont: string;
  bodyWeight: number;
  headingWeight: number;
  bodySizePx: number;
  h1SizePx: number;
  h2SizePx: number;
  h3SizePx: number;
  navSizePx: number;
  buttonSizePx: number;
  uploadedFonts: CMSUploadedFont[];
  advancedCss: string;
};

export type CMSPromotions = {
  introductoryPriceText: string;
  referralOfferText: string;
  popupEnabled: boolean;
  popupEyebrow: string;
  popupHeading: string;
  popupDescription: string;
  popupLink?: string;
  customPopupCopy?: boolean;
  collectionBannerEyebrow: string;
  collectionBannerSubtitle: string;
};

export type CMSHomepage = {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitleLine1: string;
  heroSubtitleLine2: string;
  heroButtonText: string;
  heroButtonLink: string;
  heroPosterImage: string;
  heroVideoUrl: string;
  heroQuickLinks: { label: string; href: string }[];
  storyCarousel: CMSStoryCarouselItem[];
  highlights: CMSHighlight[];
  sugarProblemEyebrow: string;
  sugarProblemHeading: string;
  sugarProblemParagraphs: string[];
  natureSolutionOverlayTitle: string;
  natureSolutionHeading: string;
  natureSolutionParagraphs: string[];
  natureSolutionImage: string;
  collectionIntroLine1: string;
  collectionIntroLine2: string;
  collectionSectionTitle: string;
  collectionSubtitle: string;
  collectionProductStories: Record<string, string>;
  craftTitle: string;
  craftLead: string;
  craftImage: string;
  philosophyHeading: string;
  philosophyPoints: string[];
  founderName: string;
  founderQuote: string;
  founderImage: string;
  founderStoryLead: string;
  founderStoryParagraphs: string[];
  whyZuceroEyebrow: string;
  whyZuceroHeading: string;
  whyZuceroParagraphs: string[];
  whyZuceroBannerTitle: string;
  whyZuceroBannerSubtitle: string;
  whyZuceroButtonText: string;
  whyZuceroButtonLink?: string;
  launchListEyebrow: string;
  launchListHeading: string;
  launchListSubtitle: string;
  customSections: CMSCustomHomepageSection[];
};

export type CMSContact = {
  eyebrow: string;
  title: string;
  intro: string;
  whatsappPhone: string;
  supportEmail: string;
  supportHours: string;
  responseNote: string;
  officeAddress: string;
  instagramUrl: string;
  youtubeUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
};

export type CMSOurStory = {
  eyebrow: string;
  title: string;
  intro: string;
  founderName: string;
  founderImage: string;
  founderQuote: string;
  storyParagraphs: string[];
  disclaimer: string;
};

export type CMSPolicyPage = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: CMSSectionBlock[];
  bottomNote?: string;
};

export type CMSPolicies = {
  shipping: CMSPolicyPage;
  returns: CMSPolicyPage;
  refunds: CMSPolicyPage;
  privacy: CMSPolicyPage;
  terms: CMSPolicyPage;
};

export type CMSGuidePage = {
  eyebrow: string;
  title: string;
  intro: string;
  faqs: CMSFAQItem[];
  sections?: (CMSSectionBlock & { links: CMSNavLink[] })[];
  bottomNote?: string;
};

export type CMSGuides = {
  desiKhand: CMSGuidePage;
  sugarAlternatives: CMSGuidePage;
};

export type CMSHeader = {
  announcementEnabled: boolean;
  announcementText: string;
  announcementLink: string;
  navLinks: CMSNavLink[];
};

export type CMSFooter = {
  tagline: string;
  fssaiNumber: string;
  cinNumber: string;
  companyName: string;
  registeredOffice: string;
  copyrightText: string;
};

export type CMSBranding = {
  headerLogo: string;
  footerLogo: string;
  faviconImage: string;
  socialShareImage: string;
  fssaiLogo: string;
};

export type CMSProductDetail = {
  recommendationEnabled: boolean;
  recommendationHeading: string;
  recommendationPricePrefix: string;
  recommendationCtaText: string;
};

export type CMSConfig = {
  homepage: CMSHomepage;
  homepageSections?: HomepageSectionSetting[];
  homepageEditorial?: HomepageEditorial;
  homepageSpotlights?: HomepageSpotlight[];
  editorialPages?: EditorialPage[];
  journal?: JournalContent;
  footerGroups?: FooterGroup[];
  pageMetadata?: Record<string, PageMetadataOverride>;
  products: Product[];
  catalogVersion?: 1;
  promotions: CMSPromotions;
  ourStory: CMSOurStory;
  contact: CMSContact;
  header: CMSHeader;
  footer: CMSFooter;
  branding: CMSBranding;
  productDetail: CMSProductDetail;
  sectionLayouts: Record<string, CMSSectionLayout>;
  layoutSizing: CMSLayoutSizing;
  policies: CMSPolicies;
  guides: CMSGuides;
  typography: CMSTypography;
  customPages?: Record<string, { title: string; contentHtml: string }>;
  updatedAt: string;
};

export const DEFAULT_CMS_CONFIG: CMSConfig = {
  homepage: {
    heroEyebrow: "Rooted in Indian sugar-making",
    heroTitleLine1: "Sweetness",
    heroTitleLine2: "is a ritual.",
    heroSubtitleLine1: "Nature perfected sweetness.",
    heroSubtitleLine2: "We simply preserved it.",
    heroButtonText: "Explore our collection",
    heroButtonLink: "#collection-title",
    heroPosterImage: "/images/hero-cinematic-poster.png",
    heroVideoUrl: "https://play.gumlet.io/embed/6a2ee82136223b22766f448c?background=true",
    heroQuickLinks: [
      { label: "Pure by nature", href: "/products/desi-khand#product-information" },
      { label: "Natural goodness", href: "#nature" },
      { label: "Mindful sweetness", href: "#problem" },
      { label: "Delicate sweetness", href: "/products/dhage-wali-mishri" },
    ],
    storyCarousel: [
      { id: "traditional", image: "/images/artisan_hands.webp", title: "Good is traditional.", copy: "Made with respect for craft.", href: "/#process", alt: "Traditional sugar-making by hand" },
      { id: "pure", image: "/images/carousel-khand-matka-v2.png", title: "Good is pure.", copy: "Khand, closer to its source.", href: "/products/desi-khand", alt: "Fine brown Desi Khand spilling from a black clay pot" },
      { id: "nature", image: "/images/carousel-dew-leaf-v2.png", title: "Good begins in nature.", copy: "Begin with sugarcane.", href: "/#nature", alt: "A dew drop resting on a green sugarcane leaf at sunrise" },
      { id: "transparent", image: "/images/carousel-mishri-v2.png", title: "Good is transparent.", copy: "Crystal by crystal.", href: "/products/dhage-wali-mishri", alt: "Natural amber-brown Mishri crystals in warm sunlight" },
      { id: "choice", image: "/images/tea_ritual.webp", title: "Good is a choice.", copy: "Choose better. Choose Zucero.", href: "/products", alt: "An everyday tea ritual with natural sweetness" },
      { id: "tradition-gud", image: "/images/carousel-gud-tradition.png", title: "Gud is tradition.", copy: "Sweetness rooted in Indian homes.", href: "/#process", alt: "Traditional Gud pieces arranged on a brass plate" },
    ],
    highlights: [
      { title: "PURE BY NATURE", description: "Nothing Artificial" },
      { title: "NATURAL GOODNESS", description: "Retains the goodness of its natural source" },
      { title: "MINDFUL SWEETNESS", description: "A natural alternative to refined sugar" },
      { title: "DELICATE SWEETNESS", description: "Light, subtle and naturally sweet" },
    ],
    sugarProblemEyebrow: "The Sugar Problem",
    sugarProblemHeading: "Sweetness lost its story.",
    sugarProblemParagraphs: [
      "Sugar begins with something beautifully simple.",
      "A stalk of sugarcane. Sunlight. Soil. Time.",
      "For generations, India knew how to turn that sweetness into Gur, Khand and Mishri — with patience, craft and a deep respect for the ingredient.",
      "But somewhere along the way, sweetness became increasingly refined, standardised and disconnected from where it began.",
      "The colour became whiter. The crystals became more uniform. The story became harder to see.",
      "We believe sweetness deserves better. Not more. Not louder. Just closer to its source.",
      "So we went back to the beginning.",
    ],
    natureSolutionOverlayTitle: "Nature’s Solution",
    natureSolutionHeading: "Begin with sugarcane. Interfere less.",
    natureSolutionParagraphs: [
      "At Zucero, we believe some things don’t need to be reinvented. They simply need to be respected.",
      "We return to traditional forms of sweetness, thoughtfully crafted from sugarcane and brought into the modern kitchen with greater care, clarity and intention.",
      "This is sweetness with its story intact. This is The Good Sugar.",
    ],
    natureSolutionImage: "/images/nature-solution-field-v3.png",
    collectionIntroLine1: "Luxury is not about adding more.",
    collectionIntroLine2: "It’s about preserving what truly matters.",
    collectionSectionTitle: "The Collection",
    collectionSubtitle: "Each one distinct. Each one with a story older than the brand.",
    collectionProductStories: {
      "desi-khand": "Before refined sugar, there was Khand — a centuries-old Indian tradition of sweetness.",
      "dhage-wali-mishri": "A centuries-old tradition of crystallised sweetness.",
    },
    craftTitle: "The Craft",
    craftLead: "At Zucero, we honour the wisdom of how sweetness was made before shortcuts became the norm.",
    craftImage: "/images/khand-craft-artisan-v2.png",
    philosophyHeading: "We believe in leaving good things alone.",
    philosophyPoints: [
      "Nature has a remarkable way of getting things right.",
      "A sugarcane stalk carries sweetness within it. Generations before us knew how to draw it out. We simply believe there is wisdom in that simplicity.",
      "At ZUCERO, we don't believe in changing something merely because we can.",
      "We believe in thoughtful sourcing. In patient craft. In honest ingredients. In knowing what belongs — and what doesn't.",
      "Because true refinement isn't about doing more. It's about knowing what to leave behind.",
    ],
    founderName: "Tamanna Sharma",
    founderQuote: "If marketing can create trust, it should also earn it.",
    founderImage: "/images/foundertamanna.webp",
    founderStoryLead:
      "With extensive leadership experience across India and international markets, Tamanna Sharma has spent years understanding the power of brands — and, more importantly, the power of trust.",
    founderStoryParagraphs: founderHomepageParagraphs,
    whyZuceroEyebrow: "Why Zucero Exists",
    whyZuceroHeading: "We question what goes into everything else. Why not sugar?",
    whyZuceroParagraphs: [
      "We know where our coffee comes from. We ask about our milk. We read the labels on what we eat.",
      "Yet sugar — something we consume every day — is rarely questioned.",
      "Zucero exists to change that. To make sweetness more thoughtful. More transparent. More connected to its source.",
      "We return to sugarcane, traditional craft and the patience of time — because we believe good sugar should be made with the same care with which you choose it.",
      "Zucero. The Good Sugar.",
    ],
    whyZuceroBannerTitle: "Experience the goodness of the first batch",
    whyZuceroBannerSubtitle: "Exclusive referral access · Deliveries begin",
    whyZuceroButtonText: "Explore the collection",
    launchListEyebrow: "The Launch List",
    launchListHeading: "Be first to taste the good sugar.",
    launchListSubtitle: "Get launch availability, founder notes, and early product access. No noisy inbox.",
    customSections: [],
  },
  homepageSections: defaultHomepageSections,
  homepageEditorial: defaultHomepageEditorial,
  homepageSpotlights: [],
  editorialPages: [],
  journal: defaultJournal,
  footerGroups: defaultFooterGroups,
  pageMetadata: {},
  products: JSON.parse(JSON.stringify(defaultProducts)),
  promotions: {
    introductoryPriceText: "Introductory price for first 100 orders only",
    referralOfferText: "Get an additional discount of 10% on referral.",
    popupEnabled: true,
    popupEyebrow: "Exclusive Referral Offer",
    popupHeading: "10% on referral",
    popupDescription: "Share the goodness of Zucero with friends and family.",
    collectionBannerEyebrow: "Experience the goodness of the first batch",
    collectionBannerSubtitle: "Introductory price for first 100 orders only · Deliveries begin",
  },
  typography: {
    bodyFont: "Outfit",
    headingFont: "Cormorant Garamond",
    accentFont: "Outfit",
    bodyWeight: 400,
    headingWeight: 400,
    bodySizePx: 0,
    h1SizePx: 0,
    h2SizePx: 0,
    h3SizePx: 0,
    navSizePx: 0,
    buttonSizePx: 0,
    uploadedFonts: [],
    advancedCss: "",
  },
  ourStory: {
    eyebrow: "Tamanna Sharma · The founder’s story",
    title: "It Started With a Simple Search for Something Better.",
    intro: "A personal search became a larger purpose — to bring traditional sweetness out of the grey and into the light.",
    founderName: "Tamanna Sharma",
    founderImage: "/images/foundertamanna.webp",
    founderQuote: "If marketing can create trust, it should also earn it.",
    storyParagraphs: [
      "My journey with Zucero began with a personal search.",
      "When I started my fitness journey, I began looking more closely at what I was consuming — and naturally, I started looking for an alternative to refined sugar.",
      "But having grown up in the heart of Haryana, sweetness had always meant something very different to me.",
      "Jaggery after a meal was tradition. It was familiar. It was something I genuinely loved.",
      "Yet as I began looking for it more consciously, I discovered something unsettling.",
      "Finding genuinely pure, unadulterated jaggery or Khand was becoming surprisingly difficult.",
      "The traditional carts. The small local sellers. Even farmers selling directly from villages.",
      "They looked wonderfully raw and authentic. But when I actually tried the products, I found that the story of “natural” did not always match what was inside.",
      "That made me realise just how grey the category had become.",
      "Jaggery, Khand and Mishri are everywhere. Yet there was no distinctive brand that made purity, provenance and the craft of these traditional sweeteners its very identity.",
      "And that raised a bigger question for me: If we can be so conscious about what goes into our food, why have we never really questioned our sugar?",
      "Today, adults are increasingly conscious about health and wellness. We read labels, change our diets and make more informed choices.",
      "But our children will still grow up around sweetness. Festivals, celebrations, desserts and little moments of indulgence will always be part of life.",
      "So perhaps the answer isn't to take sweetness away. Perhaps it is to make a better choice when we choose it.",
      "That is where Zucero began.",
      "A personal search became a larger purpose — to bring the goodness of natural sweetness out of the grey and into the light.",
    ],
    disclaimer: "Zucero products contain sugar. Traditional processing does not make them sugar-free or a treatment for health conditions.",
  },
  contact: {
    eyebrow: "Human support",
    title: "Talk to Zucero",
    intro: "Questions about products, orders, wholesale, or the launch are welcome.",
    whatsappPhone: "+91 87963 49977",
    supportEmail: "zucero.thegoodsugar@gmail.com",
    supportHours: "Monday – Saturday: 10:00 AM – 6:00 PM IST",
    responseNote: "We aim to respond during Indian business hours. Launch periods may take a little longer.",
    officeAddress: "Sector-2, Rohtak, 124001, Haryana, India",
    instagramUrl: "https://www.instagram.com/zuceroindia/",
    youtubeUrl: "https://www.youtube.com/@ZuceroIndia",
    twitterUrl: "https://x.com/zuceroindia",
    linkedinUrl: "https://www.linkedin.com/company/zuceroindia",
    facebookUrl: "https://www.facebook.com/zuceroindia",
  },
  header: {
    announcementEnabled: false,
    announcementText: "Free delivery across India on orders above ₹999",
    announcementLink: "/products",
    navLinks: [
      { label: "Our story", href: "/our-story" },
      { label: "Products", href: "/products" },
      { label: "How it’s made", href: "/#process" },
      { label: "Contact", href: "/contact" },
    ],
  },
  footer: {
    tagline: "Thoughtfully made Indian sweetness, explained honestly.",
    fssaiNumber: "20826018000800",
    cinNumber: "U56290HR2026PTC145994",
    companyName: "TIARA TRIVERSE PRIVATE LIMITED",
    registeredOffice: "Sector-2, Rohtak, 124001, Haryana, India",
    copyrightText: "© 2026 Zucero. All rights reserved.",
  },
  branding: {
    headerLogo: "/images/zucero-highres-logo.png",
    footerLogo: "/images/zucero-highres-logo.png",
    faviconImage: "/images/zucero-favicon.webp",
    socialShareImage: "/images/zucero-highres-logo.png",
    fssaiLogo: "/images/fssai-logo.png",
  },
  productDetail: {
    recommendationEnabled: true,
    recommendationHeading: "You may also like",
    recommendationPricePrefix: "From",
    recommendationCtaText: "View product",
  },
  layoutSizing: {
    sectionPaddingYPx: 0,
    sectionPaddingXPx: 0,
    contentMaxWidthPx: 0,
    cardPaddingPx: 0,
    cardRadiusPx: 0,
    cardGapPx: 0,
    cardMinWidthPx: 0,
    cardMinHeightPx: 0,
    cardImageHeightPx: 0,
    carouselCardWidthPx: 0,
    carouselCardHeightPx: 0,
  },
  sectionLayouts: {
    "homepage.hero": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.storyCarousel": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.highlights": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.problem": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.nature": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.craft": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.collection": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.philosophy": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.slowSweetness": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.founder": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.rituals": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.journal": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.whyZucero": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "homepage.launchList": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "ourStory.page": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "contact.page": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "policy.shipping": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "policy.returns": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "policy.refunds": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "policy.privacy": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "policy.terms": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "guide.desiKhand": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "guide.sugarAlternatives": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
    "product.recommendation": { textAlign: "left", image: "", imageAlt: "", imagePosition: "none" },
  },
  policies: {
    shipping: {
      eyebrow: "Delivery, clearly explained",
      title: "Shipping policy",
      intro: "Zucero currently ships within India from Haryana. Delivery serviceability and shipping charges are calculated before payment.",
      sections: [
        {
          heading: "Shipping charges",
          content:
            "All deliveries are chargeable. The shipping amount is calculated at checkout using the destination PIN code and the total packed weight of the order. When multiple products or quantities are purchased, their packed weights are combined for the shipping calculation.",
        },
        {
          heading: "Serviceability",
          content:
            "Before Razorpay opens, the checkout verifies the destination PIN code and applicable prepaid courier rate through Shiprocket. If the courier network cannot currently serve that PIN code, payment is not started.",
        },
        {
          heading: "Processing",
          content:
            "After Razorpay confirms a captured payment, the order is automatically sent to Shiprocket for fulfilment from our Haryana pickup location. The Zucero team then prepares and dispatches the parcel.",
        },
        {
          heading: "Tracking",
          content:
            "Once a shipment receives an AWB, courier tracking details can be associated with the order. Courier scans may take several hours to update after handover.",
        },
        {
          heading: "Address accuracy",
          content:
            "Please provide a complete address, reachable mobile number, correct state and six-digit PIN code. Re-shipping charges caused by an incorrect or incomplete customer address may be payable by the customer.",
        },
      ],
    },
    returns: {
      eyebrow: "We will make it right",
      title: "Returns and replacements",
      intro: "Food products need careful handling, so return eligibility depends on the condition and reason for the request.",
      sections: [
        {
          heading: "Damaged, incorrect, or missing items",
          content:
            "Contact us promptly after delivery with your order number, clear photographs of the outer package, shipping label, and affected product. Keep the original packaging until the request is resolved.",
        },
        {
          heading: "Change-of-mind returns",
          content:
            "For food-safety reasons, opened products and correctly delivered food items are generally not returnable for a change of mind. This does not limit remedies available for damaged, defective, or incorrectly supplied goods.",
        },
        {
          heading: "Resolution",
          content:
            "After verification, we may offer a replacement, refund, or another appropriate resolution. Approved refunds are returned to the original payment method according to payment-provider timelines.",
        },
      ],
      bottomNote: "For payment-specific information, read the refund policy.",
    },
    refunds: {
      eyebrow: "Fair and transparent",
      title: "Refund policy",
      intro: "Refunds are processed promptly upon verification and credited back to the original source of payment.",
      sections: [
        {
          heading: "Payment method and timeline",
          content:
            "Approved refunds are credited to the original payment method used during checkout via Razorpay. Depending on your bank, credit card company, or UPI provider, the credit typically reflects within 5 to 7 business days.",
        },
        {
          heading: "Pre-dispatch cancellations",
          content:
            "Orders cancelled before dispatch are eligible for a 100% refund. Once dispatched and handed over to the courier partner, cancellations cannot be accepted.",
        },
      ],
    },
    privacy: {
      eyebrow: "Your data is respected",
      title: "Privacy policy",
      intro: "We collect only what is strictly necessary to fulfill your orders and provide thoughtful customer support.",
      sections: [
        {
          heading: "Information we collect",
          content:
            "We collect your contact details (name, delivery address, phone number, email address) solely to process, deliver, and support your orders.",
        },
        {
          heading: "Payment security",
          content:
            "Payment processing is handled securely by Razorpay. Zucero does not collect, process, or store credit/debit card numbers, CVVs, or netbanking passwords on our servers.",
        },
        {
          heading: "Communications",
          content:
            "We may send order updates, tracking alerts, and essential service notices via WhatsApp, SMS, or email. You may opt out of non-essential communications at any time.",
        },
      ],
    },
    terms: {
      eyebrow: "Terms and conditions",
      title: "Terms of service",
      intro: "By using Zucero.thegoodsugar.in and placing an order, you agree to these terms.",
      sections: [
        {
          heading: "Product information & pricing",
          content:
            "We strive for complete accuracy in pricing, product descriptions, and weights. In the rare event of an error, we reserve the right to correct the error and contact you before proceeding.",
        },
        {
          heading: "Governing law",
          content:
            "These terms and transactions are governed by the laws of India, subject to the jurisdiction of the courts in Rohtak, Haryana.",
        },
      ],
    },
  },
  guides: publishedGuideDefaults,
  updatedAt: new Date().toISOString(),
};

export const CMS_BUCKET = "site-cms";
export const CMS_CONFIG_PATH = "config/live-site-content.json";

const legacyGuides: CMSGuides = {
    desiKhand: {
      eyebrow: "Educational Guide",
      title: "What Is Desi Khand? Shudh Khand, Organic Khand & Sugar Alternatives",
      intro: "A clear guide to Desi Khand: what Khand is, how it differs from refined sugar, what Shudh Khand and organic Khand mean, and how to read purity claims.",
      faqs: [
        {
          question: "What is Desi Khand?",
          answer:
            "Desi Khand is a traditional Indian form of cane sugar made from sugarcane juice with less refining than highly refined white sugar. Colour, texture and flavour can vary with the raw material and process.",
        },
        {
          question: "Is Shudh Khand the same as Desi Khand?",
          answer:
            "Shudh means pure, but the word itself is not proof of purity. Check the ingredient declaration, manufacturer details, food licence information and the final pack label rather than relying only on a marketing term.",
        },
        {
          question: "Is Desi Khand organic?",
          answer:
            "Desi Khand and organic Khand are not automatically the same thing. Organic is a sourcing and certification claim. A product should only be described as certified organic when the applicable certification is documented on the pack.",
        },
        {
          question: "Is Khand chemical-free sugar?",
          answer:
            "No food is literally chemical-free. Shoppers often use this phrase to mean fewer unnecessary additives or less intensive processing. Look for specific, verifiable claims on the label instead of broad chemical-free wording.",
        },
      ],
    },
    sugarAlternatives: {
      eyebrow: "Comparative Guide",
      title: "Sugar Alternatives in India: Understanding Jaggery, Khand and Natural Sweeteners",
      intro: "An honest comparison of traditional Indian sweeteners vs industrial sugar alternatives.",
      faqs: [
        {
          question: "How does Desi Khand compare to Brown Sugar?",
          answer:
            "Commercial brown sugar is typically white refined sugar with molasses sprayed back onto it. Desi Khand is made by crystallising sugarcane juice directly through traditional boiling and cooling.",
        },
        {
          question: "Can Khand be used as a 1:1 replacement in tea and baking?",
          answer:
            "Yes. Khand dissolves naturally and adds a rounded, caramel-like sweetness without the artificial aftertaste of chemical sweeteners.",
        },
      ],
    },
  };

const legacyFounderParagraphs = [
      "For her, Zucero is not just about bringing back traditional sugar alternatives. It is about restoring integrity to a category where claims often blur the truth.",
      "Her vision is simple: create a modern, conscious food brand that stands for purity without compromise, provenance without pretence, and an unwavering respect for the intelligence of the consumer.",
    ];

function mergeGuide(key: keyof CMSGuides, saved?: CMSGuidePage): CMSGuidePage {
  const current = publishedGuideDefaults[key];
  if (!saved) return current;
  if (saved.sections !== undefined) return { ...current, ...saved };
  const legacy = legacyGuides[key];
  return {
    ...current,
    eyebrow: saved.eyebrow === legacy.eyebrow ? current.eyebrow : saved.eyebrow ?? current.eyebrow,
    title: saved.title === legacy.title ? current.title : saved.title ?? current.title,
    intro: saved.intro === legacy.intro ? current.intro : saved.intro ?? current.intro,
    faqs: !Array.isArray(saved.faqs) || JSON.stringify(saved.faqs) === JSON.stringify(legacy.faqs) ? current.faqs : saved.faqs,
  };
}

export function mergeWithDefaultCMS(partial?: Partial<CMSConfig> | null): CMSConfig {
  if (!partial) return JSON.parse(JSON.stringify(DEFAULT_CMS_CONFIG));

  return {
    homepageSections: orderedHomepageSections(partial.homepageSections),
    homepageEditorial: { ...defaultHomepageEditorial, ...partial.homepageEditorial },
    homepageSpotlights: Array.isArray(partial.homepageSpotlights) ? partial.homepageSpotlights : [],
    editorialPages: Array.isArray(partial.editorialPages) ? partial.editorialPages : [],
    journal: { ...defaultJournal, ...partial.journal },
    footerGroups: Array.isArray(partial.footerGroups) ? partial.footerGroups : defaultFooterGroups,
    pageMetadata: partial.pageMetadata ?? {},
    homepage: {
      ...DEFAULT_CMS_CONFIG.homepage,
      ...(partial.homepage ?? {}),
      storyCarousel: Array.isArray(partial.homepage?.storyCarousel)
        ? partial.homepage.storyCarousel
        : DEFAULT_CMS_CONFIG.homepage.storyCarousel,
      highlights: Array.isArray(partial.homepage?.highlights)
        ? partial.homepage.highlights
        : DEFAULT_CMS_CONFIG.homepage.highlights,
      sugarProblemParagraphs: Array.isArray(partial.homepage?.sugarProblemParagraphs)
        ? partial.homepage.sugarProblemParagraphs
        : DEFAULT_CMS_CONFIG.homepage.sugarProblemParagraphs,
      natureSolutionParagraphs: Array.isArray(partial.homepage?.natureSolutionParagraphs)
        ? partial.homepage.natureSolutionParagraphs
        : DEFAULT_CMS_CONFIG.homepage.natureSolutionParagraphs,
      philosophyPoints: Array.isArray(partial.homepage?.philosophyPoints)
        ? partial.homepage.philosophyPoints
        : DEFAULT_CMS_CONFIG.homepage.philosophyPoints,
      founderStoryParagraphs: Array.isArray(partial.homepage?.founderStoryParagraphs)
        && JSON.stringify(partial.homepage.founderStoryParagraphs) !== JSON.stringify(legacyFounderParagraphs)
        ? partial.homepage.founderStoryParagraphs
        : DEFAULT_CMS_CONFIG.homepage.founderStoryParagraphs,
      whyZuceroParagraphs: Array.isArray(partial.homepage?.whyZuceroParagraphs)
        ? partial.homepage.whyZuceroParagraphs
        : DEFAULT_CMS_CONFIG.homepage.whyZuceroParagraphs,
      collectionProductStories: {
        ...DEFAULT_CMS_CONFIG.homepage.collectionProductStories,
        ...(partial.homepage?.collectionProductStories ?? {}),
      },
      customSections: Array.isArray(partial.homepage?.customSections)
        ? partial.homepage.customSections
        : DEFAULT_CMS_CONFIG.homepage.customSections,
    },
    catalogVersion: partial.catalogVersion === 1 ? 1 : undefined,
    products: partial.catalogVersion === 1 && Array.isArray(partial.products)
      ? partial.products
      : defaultProducts.map((product) => {
          // Older CMS snapshots predate the current prices, photos, and sizes.
          const saved = partial.products?.find((candidate) => candidate.slug === product.slug);
          if (!saved) return product;
          return {
            ...product,
            name: saved.name ?? product.name,
            eyebrow: saved.eyebrow ?? product.eyebrow,
            description: saved.description ?? product.description,
            ingredients: saved.ingredients ?? product.ingredients,
          };
        }),
    promotions: {
      ...DEFAULT_CMS_CONFIG.promotions,
      ...(partial.promotions ?? {}),
    },
    ourStory: {
      ...DEFAULT_CMS_CONFIG.ourStory,
      ...(partial.ourStory ?? {}),
      storyParagraphs: Array.isArray(partial.ourStory?.storyParagraphs)
        ? partial.ourStory.storyParagraphs
        : DEFAULT_CMS_CONFIG.ourStory.storyParagraphs,
    },
    contact: {
      ...DEFAULT_CMS_CONFIG.contact,
      ...(partial.contact ?? {}),
    },
    header: {
      ...DEFAULT_CMS_CONFIG.header,
      ...(partial.header ?? {}),
      navLinks: Array.isArray(partial.header?.navLinks)
        ? partial.header.navLinks
        : DEFAULT_CMS_CONFIG.header.navLinks,
    },
    footer: {
      ...DEFAULT_CMS_CONFIG.footer,
      ...(partial.footer ?? {}),
    },
    branding: {
      ...DEFAULT_CMS_CONFIG.branding,
      ...(partial.branding ?? {}),
    },
    productDetail: {
      ...DEFAULT_CMS_CONFIG.productDetail,
      ...(partial.productDetail ?? {}),
    },
    sectionLayouts: {
      ...DEFAULT_CMS_CONFIG.sectionLayouts,
      ...(partial.sectionLayouts ?? {}),
    },
    layoutSizing: {
      ...DEFAULT_CMS_CONFIG.layoutSizing,
      ...(partial.layoutSizing ?? {}),
    },
    policies: {
      shipping: {
        ...DEFAULT_CMS_CONFIG.policies.shipping,
        ...(partial.policies?.shipping ?? {}),
        sections: Array.isArray(partial.policies?.shipping?.sections)
          ? partial.policies.shipping.sections
          : DEFAULT_CMS_CONFIG.policies.shipping.sections,
      },
      returns: {
        ...DEFAULT_CMS_CONFIG.policies.returns,
        ...(partial.policies?.returns ?? {}),
        sections: Array.isArray(partial.policies?.returns?.sections)
          ? partial.policies.returns.sections
          : DEFAULT_CMS_CONFIG.policies.returns.sections,
      },
      refunds: {
        ...DEFAULT_CMS_CONFIG.policies.refunds,
        ...(partial.policies?.refunds ?? {}),
        sections: Array.isArray(partial.policies?.refunds?.sections)
          ? partial.policies.refunds.sections
          : DEFAULT_CMS_CONFIG.policies.refunds.sections,
      },
      privacy: {
        ...DEFAULT_CMS_CONFIG.policies.privacy,
        ...(partial.policies?.privacy ?? {}),
        sections: Array.isArray(partial.policies?.privacy?.sections)
          ? partial.policies.privacy.sections
          : DEFAULT_CMS_CONFIG.policies.privacy.sections,
      },
      terms: {
        ...DEFAULT_CMS_CONFIG.policies.terms,
        ...(partial.policies?.terms ?? {}),
        sections: Array.isArray(partial.policies?.terms?.sections)
          ? partial.policies.terms.sections
          : DEFAULT_CMS_CONFIG.policies.terms.sections,
      },
    },
    typography: {
      ...DEFAULT_CMS_CONFIG.typography,
      ...(partial.typography ?? {}),
      uploadedFonts: Array.isArray(partial.typography?.uploadedFonts)
        ? partial.typography.uploadedFonts
        : DEFAULT_CMS_CONFIG.typography.uploadedFonts,
    },
    guides: {
      desiKhand: mergeGuide("desiKhand", partial.guides?.desiKhand),
      sugarAlternatives: mergeGuide("sugarAlternatives", partial.guides?.sugarAlternatives),
    },
    customPages: partial.customPages ?? {},
    updatedAt: partial.updatedAt || DEFAULT_CMS_CONFIG.updatedAt,
  };
}

export function publicCMSConfig(config: CMSConfig): CMSConfig {
  const visible = {
    ...config,
    homepageSpotlights: config.homepageSpotlights?.filter((spotlight) => spotlight.enabled),
    editorialPages: config.editorialPages?.filter((page) => page.visible),
    journal: config.journal && { ...config.journal, articles: config.journal.articles.filter((article) => article.visible) },
  };
  if (config.catalogVersion !== 1) return visible;
  return {
    ...visible,
    products: config.products
      .filter((product) => product.status !== "hidden")
      .map((product) => ({
        ...product,
        variants: product.variants.filter((variant) => variant.enabled !== false && (variant.pricePaise ?? 0) > 0),
      }))
      .filter((product) => product.variants.length > 0),
  };
}

export async function getLiveCMSConfig({ requireCurrentCatalog = false } = {}): Promise<CMSConfig> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (supabaseUrl) {
    try {
      const publicUrl = `${supabaseUrl}/storage/v1/object/public/${CMS_BUCKET}/${CMS_CONFIG_PATH}?t=${Date.now()}`;
      const res = await fetch(publicUrl, { cache: "no-store" });
      if (res.ok) return publicCMSConfig(mergeWithDefaultCMS(await res.json()));
    } catch {
      // Try authenticated storage if the public endpoint is unavailable.
    }
    try {
      const db = supabaseAdmin();
      const { data, error } = await db.storage.from(CMS_BUCKET).download(CMS_CONFIG_PATH);
      if (!error && data) return publicCMSConfig(mergeWithDefaultCMS(JSON.parse(await data.text())));
    } catch {
      // Storefront pages can still render the bundled catalog during a storage outage.
    }
  }
  if (requireCurrentCatalog) throw new Error("The live catalog is unavailable. Please try again.");
  return mergeWithDefaultCMS(null);
}
