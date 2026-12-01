export const site = {
  name: "R3LIA Realty",
  tagline: "Luxury real estate, intelligently represented.",
  url: "https://r3liarealty.com",
  navCta: "Private Consultation",

  hero: {
    eyebrow: "Private Real Estate Advisory",
    headline: "Luxury real estate, intelligently represented.",
    subheadline:
      "Elevated marketing, strategic communication, and data-informed advisory for premium residential properties.",
    primaryCta: { label: "View Current Offering", href: "/properties/highland" },
    secondaryCta: { label: "Request Private Consultation", href: "/contact" }
  },

  contact: {
    brokerName: "K. JP Castera",
    brokerTitle: "Broker",
    email: "jp@r3liarealty.com",
    phone: "(754) 272-5890",
    phoneHref: "tel:+17542725890",
    address: "2719 Hollywood Boulevard #H-47, Hollywood, FL 33020, USA"
  },

  // HAVN — the buyer decision workspace R3LIA builds and operates (havnway.com).
  // Public product explanation and current availability.
  havn: {
    name: "HAVN",
    url: "https://havnway.com",
    eyebrow: "Built by R3LIA",
    headline: "HAVN. One place for a buyer to decide.",
    operatorStatement:
      "HAVN is a buyer decision workspace built and operated by Rate Rebate Realty, PLLC, doing business as R3LIA Realty.",
    summary:
      "HAVN gives home buyers a place to revisit homes, save what matters, compare options, and ask questions about a property.",
    forBuyers: [
      "Revisit the homes you are considering in one place.",
      "Save what matters and compare the options.",
      "Ask questions as you think through the next step."
    ],
    availability:
      "HAVN is designed for invited real estate agents, including agents at other brokerages, to share buyer workspaces while staying with their own brokerages. Agent workspace access is currently limited to HAVN’s internal team. The invitation flow offers three free buyer workspaces before HAVN account setup.",
    afterThreeWorkspacesUrl: "https://havnway.com/about#after-three-workspaces",
    cta: { label: "Visit HAVN", href: "https://havnway.com" }
  },

  legal: {
    listingBrokerage: "Castera Realty Corp",
    /** The licensed name behind the R3LIA Realty trade name (Florida DBPR). */
    licensedName: "Rate Rebate Realty, PLLC d/b/a R3LIA Realty",
    licenseLine: "R3LIA Realty is the registered trade name of Rate Rebate Realty, PLLC, a Florida licensed real estate brokerage (DBPR CQ1069806).",
    footerNotice:
      "Highland is listed by Castera Realty Corp and marketed by R3LIA Realty with the listing brokerage's permission. Property information is provided for marketing purposes, deemed reliable but not guaranteed, and should be independently verified. Equal Housing Opportunity.",
    stagingDisclosure:
      "Select interior images may be virtually staged or digitally edited for presentation purposes. Actual property conditions should be verified during a private showing."
  }
};

export const representationPillars = [
  {
    title: "Positioning",
    description:
      "Every residence is framed through narrative, design, and market context so its value is understood before it is discussed."
  },
  {
    title: "Intelligence",
    description:
      "Decision guidance combines local expertise with structured intelligence models, shaped to support timing and negotiation."
  },
  {
    title: "Discretion",
    description:
      "Private communication, controlled visibility, and selective buyer qualification define how opportunities are represented."
  }
];
