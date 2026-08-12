export interface NavLink {
  label: string;
  href: string;
}

export interface Pillar {
  title: string;
  description: string;
  tag: string;
}

export interface ApproachCard {
  number: string;
  title: string;
  description: string;
  iconName: "search" | "target" | "calculator" | "shield-check" | "layout" | "activity";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export interface PartnerPrinciple {
  title: string;
  description: string;
  iconName: "file-text" | "bar-chart-3" | "scale" | "message-square";
}

export const siteContent = {
  meta: {
    title: "Adisea Affiliate | Google Ads Affiliate Media Buying",
    description:
      "Adisea Affiliate is a Brazil-based affiliate media buying operation focused on Google Ads, high-intent search, and disciplined offer evaluation across international markets.",
    domain: "affiliate.adisea.com.br",
    canonicalUrl: "https://affiliate.adisea.com.br",
    contactEmail: "contato@adisea.com.br",
    founder: "Guilherme Cardoso de Carvalho",
    legalName: "Guilherme Cardoso de Carvalho",
    cnpj: "66.696.773/0001-62",
    country: "Brazil",
    foundedYear: "2026",
  },
  nav: {
    brand: "Adisea Affiliate",
    tagline: "Media Buying Operation",
    links: [
      { label: "About", href: "#about" },
      { label: "Approach", href: "#approach" },
      { label: "Process", href: "#process" },
      { label: "Partners", href: "#partners" },
      { label: "Contact", href: "#contact" },
    ] as NavLink[],
    cta: {
      label: "Partner With Us",
      href: "#contact",
    },
  },
  hero: {
    eyebrow: "AFFILIATE MEDIA BUYING • GOOGLE ADS",
    headline: {
      line1: "High-intent search.",
      line2: "Carefully selected offers.",
      line3: "Disciplined execution.",
    },
    subheadline:
      "Adisea Affiliate is a Brazil-based affiliate media buying operation focused on Google Ads and high-intent search. We evaluate opportunities carefully before launch and work with partners through a disciplined, performance-minded approach.",
    badge: "Based in Brazil • International Market Perspective",
    ctaPrimary: {
      label: "Partner With Us",
      href: "#contact",
    },
    ctaSecondary: {
      label: "See Our Approach",
      href: "#approach",
    },
    technicalNotice: "Structured evaluation across demand, intent, economics, compliance & risk.",
  },
  trustPillars: [
    {
      tag: "CORE CHANNEL",
      title: "Google Ads Focus",
      description:
        "High-intent paid search is at the center of our traffic strategy, connecting commercial queries with relevant destinations.",
    },
    {
      tag: "DISCIPLINED FILTER",
      title: "Structured Evaluation",
      description:
        "Opportunities are reviewed across demand, intent, economics, compliance, and risk before a single dollar of budget is committed.",
    },
    {
      tag: "GLOBAL HORIZON",
      title: "International Outlook",
      description:
        "Based in Brazil with the technical framework and market research discipline to evaluate affiliate opportunities internationally.",
    },
  ] as Pillar[],
  about: {
    id: "about",
    eyebrow: "OPERATOR & PHILOSOPHY",
    heading: "About Adisea Affiliate",
    paragraphs: [
      "Adisea Affiliate is an independent affiliate media buying operation founded and operated by Guilherme Cardoso de Carvalho.",
      "We focus on discovering, evaluating and promoting selected affiliate opportunities through Google Ads, with particular attention to high-intent search traffic.",
      "Based in Brazil, we operate with an international market perspective and value clear communication, responsible execution and long-term partner relationships.",
    ],
    founderDetail: {
      name: "Guilherme Cardoso de Carvalho",
      role: "Founder & Media Buyer",
      focus: "Google Ads & High-Intent Search Architecture",
      base: "Brazil • Global Operations",
    },
    coreValues: [
      {
        title: "Capital Discipline",
        text: "We test conservatively, relying on verifiable search intent rather than speculative volume.",
      },
      {
        title: "Compliance First",
        text: "Strict adherence to partner guidelines, trademark policies, PPC rules, and promotional boundaries.",
      },
      {
        title: "Long-term Alignment",
        text: "We build sustainable, professional campaigns designed to benefit both advertiser and media buyer.",
      },
    ],
  },
  approach: {
    id: "approach",
    eyebrow: "OUR APPROACH",
    heading: "We evaluate before we invest.",
    subheading:
      "Paid traffic starts with a hypothesis. Before committing budget, we look for evidence that an opportunity has the demand, intent, economics and operational conditions required for a responsible test.",
    cards: [
      {
        number: "01",
        title: "Search Demand",
        description:
          "We look for evidence that people are actively searching for the product, brand or related commercial queries.",
        iconName: "search",
      },
      {
        number: "02",
        title: "Commercial Intent",
        description:
          "Search volume alone is not enough. We evaluate whether the queries indicate real buying or product-research intent.",
        iconName: "target",
      },
      {
        number: "03",
        title: "Offer Economics",
        description:
          "Commission structure, expected acquisition costs and commercial conditions are considered before traffic is launched.",
        iconName: "calculator",
      },
      {
        number: "04",
        title: "Compliance & Traffic Rules",
        description:
          "Partner-specific requirements for paid search, brand usage, PPC and promotional practices are reviewed before activation.",
        iconName: "shield-check",
      },
      {
        number: "05",
        title: "Destination Experience",
        description:
          "Landing pages and purchase journeys are considered as part of the overall opportunity, not separately from traffic acquisition.",
        iconName: "layout",
      },
      {
        number: "06",
        title: "Risk & Scalability",
        description:
          "We favor controlled testing and evidence-based decisions before increasing exposure.",
        iconName: "activity",
      },
    ] as ApproachCard[],
  },
  process: {
    id: "process",
    eyebrow: "SYSTEMATIC WORKFLOW",
    heading: "A disciplined path from opportunity to campaign.",
    subheading:
      "From initial offer intake to data-backed scaling, every campaign moves through a structured, multi-stage review.",
    steps: [
      {
        number: "01",
        title: "RESEARCH",
        description:
          "We investigate the offer, search landscape, user intent and relevant partner requirements.",
        details: [
          "Search intent & query mapping",
          "SERP competition & CPC landscape",
          "Partner policy & promotional terms",
        ],
      },
      {
        number: "02",
        title: "EVALUATE",
        description:
          "We assess opportunity quality across demand, competition, economics, destination experience and risk.",
        details: [
          "Unit economics & payout feasibility",
          "Conversion funnel integrity",
          "Compliance & traffic clearance",
        ],
      },
      {
        number: "03",
        title: "LAUNCH",
        description:
          "When the conditions and traffic permissions are clear, campaigns begin with controlled exposure.",
        details: [
          "Granular campaign structuring",
          "Exact & high-intent targeting",
          "Controlled initial budget allocation",
        ],
      },
      {
        number: "04",
        title: "OPTIMIZE",
        description:
          "Real campaign data informs subsequent decisions around queries, costs and traffic allocation.",
        details: [
          "Search term filtering & negative lists",
          "Bid strategy refinement",
          "Evidence-based budget scaling",
        ],
      },
    ] as ProcessStep[],
  },
  partnership: {
    id: "partners",
    eyebrow: "PARTNERSHIP STANDARDS",
    heading: "Built for clear, professional partnerships.",
    subheading:
      "We work with selected partners and opportunities where traffic permissions, attribution, commercial terms and customer experience are clear enough to support disciplined paid-search execution.",
    principles: [
      {
        title: "Clear Traffic Guidelines",
        description:
          "Clear rules on allowed keywords, search advertising terms, trademark policies, and geographical targeting.",
        iconName: "file-text",
      },
      {
        title: "Reliable Attribution",
        description:
          "Transparent tracking, clean postbacks, and accurate conversion measurement for accountability.",
        iconName: "bar-chart-3",
      },
      {
        title: "Transparent Commercial Terms",
        description:
          "Predictable commission structures, verified payment schedules, and clear terms of collaboration.",
        iconName: "scale",
      },
      {
        title: "Responsive Communication",
        description:
          "Professional dialogue with partnership and affiliate managers to resolve questions quickly and efficiently.",
        iconName: "message-square",
      },
    ] as PartnerPrinciple[],
    cta: {
      label: "Partner With Us",
      href: "#contact",
    },
  },
  contact: {
    id: "contact",
    eyebrow: "GET IN TOUCH",
    heading: "Let's explore a fit.",
    subheading:
      "If you represent an offer or partnership that may be suitable for high-intent paid search, we'd be glad to review it.",
    email: "contato@adisea.com.br",
    preferEmailText: "Prefer direct email? Send your inquiry to:",
    form: {
      nameLabel: "Your Name",
      namePlaceholder: "e.g. Alex Morgan",
      emailLabel: "Work Email",
      emailPlaceholder: "alex@company.com",
      companyLabel: "Company / Organization (Optional)",
      companyPlaceholder: "Network, Advertiser, or Brand name",
      websiteLabel: "Website / Offer URL (Optional)",
      websitePlaceholder: "https://yourbrand.com",
      messageLabel: "Message / Offer Overview",
      messagePlaceholder:
        "Please provide brief details about the offer, target geography, traffic guidelines, or partnership specifics...",
      submitLabel: "Send Inquiry",
      submittingLabel: "Processing...",
    },
  },
  footer: {
    brand: "Adisea Affiliate",
    tagline: "Independent Affiliate Media Buying Operation",
    founder: "Guilherme Cardoso de Carvalho",
    legalName: "Guilherme Cardoso de Carvalho",
    cnpj: "CNPJ: 66.696.773/0001-62",
    country: "Brazil",
    email: "contato@adisea.com.br",
    copyright: `© 2026 Adisea Affiliate. All rights reserved.`,
  },
};
