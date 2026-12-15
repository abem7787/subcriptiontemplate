export const SITE_URL = "https://rightangletechs.com";
export const SITE_NAME = "Right Angle Tech";
export const LEGAL_NAME = "Right Angle Tech LLC";
export const SLOGAN = "Smart Software, Done Right.";
export const EMAIL = "rightangletechbusinesssolution@gmail.com";
export const PHONE_E164 = "+13478155674";
export const PHONE_DISPLAY = "+1 (347) 815-5674";
export const PHONE_SCHEMA = "+1-347-815-5674";
export const OG_IMAGE = `${SITE_URL}/rightangletech.png`;
export const OG_IMAGE_WIDTH = 1024;
export const OG_IMAGE_HEIGHT = 1024;
export const OG_IMAGE_ALT = `${SITE_NAME} logo`;
export const X_PROFILE_URL = "https://x.com/AbeM337695";
export const X_HANDLE = "@AbeM337695";
export const BLOG_DESCRIPTION =
  "Notes from Right Angle Tech LLC on California labor-law recordkeeping, community cryptocurrency pilots, and a machine-learning experiment for biomass fuel.";

export const HOME_TITLE = `${SITE_NAME} | Grok Prompts for Marketing and Logistics`;
export const HOME_DESCRIPTION =
  "Right Angle Tech LLC sets up Grok prompts so solo founders and larger teams can manage marketing and business logistics with fewer people in the loop.";

export const PROMPT_WORK = [
  {
    title: "Marketing",
    items: [
      "Who the offer is for, and the line that should lead.",
      "Three ad headlines and one description, sized for Google Ads, for you to edit before a campaign.",
      "A follow-up note after someone inquires.",
      "Landing-page wording that matches the ad.",
    ],
  },
  {
    title: "Business logistics",
    items: [
      "How a new inquiry is captured, answered, and handed off.",
      "A daily checklist one person can run.",
      "Which steps stay with a person, and which the prompt prepares.",
      "A short operating note when a larger team wants fewer handoffs.",
    ],
  },
];

export const SERVICES = [
  {
    id: "grok-marketing",
    name: "Grok marketing prompts",
    description:
      "Prompts that draft the audience, Google Ads headlines and a description, a follow-up note, and landing-page lines. You edit them before anything is published.",
  },
  {
    id: "grok-logistics",
    name: "Grok business logistics prompts",
    description:
      "Prompts for inquiry intake, a daily operating checklist, and handoffs, so the same work needs fewer people in the loop.",
  },
  {
    id: "one-person",
    name: "One-person company setup",
    description:
      "A practical prompt set a founder can run from home for selling, follow-up, and daily operations.",
  },
  {
    id: "enterprise-overhead",
    name: "Larger teams with less overhead",
    description:
      "The same marketing and logistics prompts for a company that wants fewer handoffs on repeat work.",
  },
  {
    id: "lead-generation",
    name: "Inquiry from the same note",
    description:
      "The Grok plan form emails the draft to Right Angle Tech as an inquiry, with your name, email, and the work you described.",
  },
];

export const FAQS = [
  {
    question: "Can one person run a company from home with AI?",
    answer:
      "That is the mission. Right Angle Tech LLC sets up Grok prompts for marketing and business logistics so a solo founder can handle inquiries, follow-up, and daily operations with less overhead. A person still approves the decisions that matter.",
  },
  {
    question: "Do you work with large companies as well as solo founders?",
    answer:
      "Yes. The same idea applies to a larger team: keep the work, and remove the extra overhead. Projects are remote, in English, for clients in the United States and other countries.",
  },
  {
    question: "What do the Grok prompts cover?",
    answer:
      "Marketing and business logistics. Marketing covers the audience, ad lines you can edit for Google Ads, follow-up, and landing-page wording. Logistics covers inquiry intake, a daily checklist, and which steps stay with a person. You describe the business on the Get a Grok plan form. The draft stays practical, and the same note is emailed to Right Angle Tech as an inquiry.",
  },
  {
    question: "How do Google Ads connect to this website?",
    answer:
      "Send the ad to this homepage. When someone sends a plan or a contact message, the site records a generate_lead event in Google Analytics. Mark that event as a conversion, then import it into Google Ads. Campaign tags already on the link are stored with the inquiry. This does not promise a ranking or a sales result.",
  },
  {
    question: "How should we start?",
    answer:
      "Use the Grok plan form, or the contact form, with your name, email, and the work you want to lighten. You can also call or message WhatsApp at +1 (347) 815-5674.",
  },
  {
    question: "What does a build include after the plan?",
    answer:
      "A written scope, the automation, and a handover. Published starting points on this site include a patent consultation at $499 and product builds from $10,000, depending on scope. One support option listed here is $40 per month for the MVP package. The figure comes from the work, not a generic package.",
  },
];

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return `${SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function baseStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: LEGAL_NAME,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: OG_IMAGE,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
        },
        image: OG_IMAGE,
        email: EMAIL,
        telephone: PHONE_SCHEMA,
        slogan: SLOGAN,
        description: HOME_DESCRIPTION,
        sameAs: [X_PROFILE_URL],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: PHONE_SCHEMA,
          email: EMAIL,
          contactType: "customer support",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#business`,
        name: LEGAL_NAME,
        url: `${SITE_URL}/`,
        image: OG_IMAGE,
        telephone: PHONE_SCHEMA,
        email: EMAIL,
        slogan: SLOGAN,
        description: HOME_DESCRIPTION,
        sameAs: [X_PROFILE_URL],
        priceRange: "$$",
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        areaServed: [
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "Canada" },
          { "@type": "Place", name: "Europe" },
          { "@type": "Place", name: "Latin America" },
        ],
        knowsAbout: SERVICES.map((service) => service.name),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AI automation for lean companies",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              url: `${SITE_URL}/#grok-agent`,
              provider: { "@id": `${SITE_URL}/#organization` },
              areaServed: "Worldwide",
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: HOME_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function faqStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#faq h3", "#faq .faq-answer"],
    },
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
