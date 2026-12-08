import type { Metadata } from "next";

export const site = {
  name: "R3LIA Realty",
  url: "https://www.r3liarealty.com",
  headline: "Real estate, designed to work better.",
  description: "We build practical technology to make real estate decisions clearer and the work around them more efficient.",
  contact: {
    brokerName: "K. JP Castera",
    brokerTitle: "Broker",
    email: "jp@r3liarealty.com",
    phone: "(754) 272-5890",
    phoneHref: "tel:+17542725890",
    address: "2719 Hollywood Boulevard #H-47, Hollywood, FL 33020, USA"
  },
  havn: {
    url: "https://havnway.com/",
    operatorStatement: "HAVN is a buyer decision workspace built and operated by Rate Rebate Realty, PLLC, doing business as R3LIA Realty.",
    summary: "HAVN gives home buyers a place to revisit homes, save what matters, compare options, and ask questions about a property.",
    availability: "Agent access to HAVN is available by personalized invitation. Try HAVN with up to three buyer workspaces, free for 30 days.",
    trialDetails: "Your trial starts when you create your first workspace. Sign up before creating a fourth workspace or to continue after your trial ends.",
    afterThreeWorkspacesUrl: "https://havnway.com/about#after-three-workspaces"
  },
  legal: {
    licensedName: "Rate Rebate Realty, PLLC",
    identity: "Rate Rebate Realty, PLLC, doing business as R3LIA Realty.",
    license: "CQ1069806",
    licenseLine: "Florida licensed real estate brokerage · DBPR CQ1069806",
    housing: "Equal Housing Opportunity"
  }
};

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const isHome = path === "/";
  const socialTitle = isHome ? `${site.name} | ${title}` : `${title} | ${site.name}`;
  const url = new URL(path, site.url);
  const image = {
    url: isHome ? "/images/r3lia-home-social.jpg" : "/images/r3lia-social.png",
    width: 1200,
    height: 630,
    alt: isHome
      ? "An agent and buyer compare two homes and a floor plan at a kitchen table."
      : "R3LIA Realty. Real estate, designed to work better."
  };

  return {
    title: isHome ? { absolute: socialTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: { title: socialTitle, description, type: "website", url, siteName: site.name, images: [image] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] }
  };
}
