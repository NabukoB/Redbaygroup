import type { Metadata } from "next";
import { locations } from "@/lib/locations";
import { companies, companyHref, openingHours, site } from "@/lib/site";

// Builds the title, description, canonical address and share-card data for one page.
export function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  image,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  image?: string; // a share picture under /share/, for example "g-my-guide"
}): Metadata {
  const url = `${site.url}${path}`;
  const shareTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const picture = image ? `${site.url}/share/${image}.png` : `${site.url}/og.png`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title: shareTitle,
      description,
      siteName: site.name,
      locale: "en_KE",
      images: [{ url: picture, width: 1200, height: 630, alt: image ? shareTitle : `${site.name}: ${site.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [picture],
    },
  };
}

// The business, described for search engines. Email is only included once it
// is confirmed real (site.emailIsReal).
export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legal,
    alternateName: [site.googleProfileName, "Redbay Construction"],
    sameAs: [site.googleProfile, site.facebook],
    url: `${site.url}/`,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og.png`,
    slogan: site.tagline,
    description:
      "Redbay Group builds homes, schools and the infrastructure that supports better living and learning in Kenya, through Redbay Construction, Redbay Schools, Redbay Interiors and Redbay Energy, and supplies building materials, starting with water tanks, through Redbay Essentials.",
    foundingDate: String(site.founded),
    founder: { "@type": "Person", name: "Bonface Nabuko", jobTitle: "Director and Project Manager" },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.streetAddress,
      addressLocality: "Ruaraka, Nairobi",
      addressRegion: "Nairobi",
      addressCountry: "KE",
    },
    areaServed: [
      { "@type": "Country", name: "Kenya" },
      ...locations.flatMap((l) => l.counties).map((c) => ({ "@type": "AdministrativeArea", name: `${c} County, Kenya` })),
    ],
    knowsAbout: ["Residential construction", "School construction", "Interior finishes", "Solar and wind energy", "Water storage tanks"],
    department: companies.map((c) => ({
      "@type": "Organization",
      name: c.name,
      url: `${site.url}${companyHref(c)}`,
      description: c.text,
    })),
    openingHoursSpecification: openingHours
      .filter((h) => h.days.length)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
    telephone: site.phone.replace(/\s/g, ""),
    ...(site.emailIsReal ? { email: site.email } : {}),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
