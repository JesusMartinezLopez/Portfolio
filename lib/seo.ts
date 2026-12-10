import { portfolio, publicPath } from "@/data/portfolio";

function getSiteUrl() {
  const configured = process.env.SITE_URL?.trim();
  if (!configured) return undefined;
  const url = new URL(configured);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL debe ser el origen del portfolio (protocolo y dominio).");
  }
  return url;
}

export const siteUrl = getSiteUrl();
export const siteTitle = `${portfolio.name} | ${portfolio.title}`;

export function canonical(path: string) {
  return siteUrl ? new URL(publicPath(path), siteUrl).href : undefined;
}

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.name,
  jobTitle: portfolio.title,
  description: portfolio.seoDescription,
  email: `mailto:${portfolio.email}`,
  url: canonical("/"),
  sameAs: Object.values(portfolio.socials).filter(Boolean),
  address: { "@type": "PostalAddress", addressLocality: "Albacete", addressCountry: "ES" },
  knowsAbout: ["Desarrollo Full Stack", "Inteligencia artificial generativa", "Automatización de procesos"],
};
