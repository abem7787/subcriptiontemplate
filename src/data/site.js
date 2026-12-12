export const SITE_URL = "https://rightangletechs.com";
export const SITE_NAME = "Right Angle Tech";
export const LEGAL_NAME = "Right Angle Tech LLC";
export const SLOGAN = "Smart Software, Done Right.";
export const EMAIL = "rightangletechbusinesssolution@gmail.com";
export const PHONE_E164 = "+13478155674";
export const PHONE_DISPLAY = "+1 (347) 815-5674";
export const PHONE_SCHEMA = "+1-347-815-5674";
export const OG_IMAGE = `${SITE_URL}/rightangletech.png`;

export const HOME_TITLE = `${SITE_NAME} | AI Automation with Less Overhead`;
export const HOME_DESCRIPTION =
  "Right Angle Tech LLC helps solo entrepreneurs, one-person companies at home, and large teams use AI software automation, including Grok, to run operations and ads with less overhead.";

export const SERVICES = [
  {
    id: "one-person",
    name: "One-person company automation",
    description:
      "Software and Grok workflows so a founder can sell, follow up, and operate without a large staff.",
  },
  {
    id: "home-business",
    name: "Home-based AI operations",
    description:
      "Automation for the daily work of a solo business: inquiries, ads, and customer follow-up.",
  },
  {
    id: "enterprise-overhead",
    name: "Enterprise automation with less overhead",
    description:
      "The same lean system for a larger company that wants fewer handoffs on repeat work.",
  },
  {
    id: "grok-marketing",
    name: "Grok marketing and ad drafts",
    description:
      "A Grok agent that drafts a short operating plan and Google Ads lines, then sends the inquiry to Right Angle Tech.",
  },
  {
    id: "lead-generation",
    name: "Website lead generation",
    description:
      "A landing page, inquiry form, and analytics event so an ad click can become a call, a message, or a proposal.",
  },
];

export const FAQS = [
  {
    question: "Can one person run a company from home with AI?",
    answer:
      "That is the mission. Right Angle Tech LLC builds software automation, including Grok workflows, so a solo founder can handle inquiries, follow-up, and promotion with less overhead. A person still approves the decisions that matter.",
  },
  {
    question: "Do you work with large companies as well as solo founders?",
    answer:
      "Yes. The same idea applies to a larger team: keep the work, and remove the extra overhead. Projects are remote, in English, for clients in the United States and other countries.",
  },
  {
    question: "What does the Grok marketing agent do?",
    answer:
      "You describe the business and who it serves. Grok drafts a short automation plan and ad lines you can edit for Google Ads. The same note is emailed to Right Angle Tech so the inquiry includes the plan.",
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
        logo: OG_IMAGE,
        image: OG_IMAGE,
        email: EMAIL,
        telephone: PHONE_SCHEMA,
        slogan: SLOGAN,
        description: HOME_DESCRIPTION,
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
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function faqStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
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
