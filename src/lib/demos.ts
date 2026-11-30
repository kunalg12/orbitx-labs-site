export interface DesignDemo {
  slug: string;
  title: string;
  subtitle: string;
  htmlPath: string;
  caseStudyPath: string;
  badge: string;
  frameBackground?: string;
}

export const DESIGN_DEMOS: DesignDemo[] = [
  {
    slug: "wood-sand-cafe",
    title: "Wood & Sand Cafe",
    subtitle: "Luxury Editorial Redesign · Ahilyanagar",
    htmlPath: "/designs/wood-sand-cafe.html",
    caseStudyPath: "/work/wood-sand-cafe",
    badge: "Concept Design",
    frameBackground: "#F6F1EA",
  },
  {
    slug: "aaroha-atelier",
    title: "Aaroha Atelier",
    subtitle: "Architecture & Spatial Design · Pune & Mumbai",
    htmlPath: "/designs/aaroha-atelier.html",
    caseStudyPath: "/work/aaroha-atelier",
    badge: "Concept Design",
    frameBackground: "#F6F3EE",
  },
  {
    slug: "kinetix-sanctuary",
    title: "KINETIX Sanctuary",
    subtitle: "Performance & Recovery Club · Baner-Balewadi, Pune",
    htmlPath: "/designs/kinetix-sanctuary.html",
    caseStudyPath: "/work/kinetix-sanctuary",
    badge: "Concept Design",
    frameBackground: "#0E0F10",
  },
  {
    slug: "aurelia-residences",
    title: "Aurelia Residences & Sky Villas",
    subtitle: "Luxury Real Estate Flagship · Kalyani Nagar & Koregaon Park, Pune",
    htmlPath: "/designs/aurelia-residences.html",
    caseStudyPath: "/work/aurelia-residences",
    badge: "Concept Design",
    frameBackground: "#F5F2EC",
  },
  {
    slug: "solis-mobility",
    title: "SOLIS EV Sanctuary",
    subtitle: "Bespoke EV & Urban Mobility · Pune & Mumbai",
    htmlPath: "/designs/solis-mobility.html",
    caseStudyPath: "/work/solis-mobility",
    badge: "Concept Design",
    frameBackground: "#0B0D0F",
  },
  {
    slug: "vedanta-sanctuary",
    title: "VEDANTA Sanctuary",
    subtitle: "Sahyadri Wellness & Heritage Sanctuary · Mulshi & Lonavala",
    htmlPath: "/designs/vedanta-sanctuary.html",
    caseStudyPath: "/work/vedanta-sanctuary",
    badge: "Concept Design",
    frameBackground: "#F4EFE6",
  },
  {
    slug: "lumina-botanicals",
    title: "LÚMINA Botanicals",
    subtitle: "Cold-Pressed Ayurvedic & Clinical Skincare · Mumbai & Pune",
    htmlPath: "/designs/lumina-botanicals.html",
    caseStudyPath: "/work/lumina-botanicals",
    badge: "Concept Design",
    frameBackground: "#FAF6F0",
  },
  {
    slug: "carta-dispatch",
    title: "The Carta Dispatch",
    subtitle: "Broadsheet Roastery & Dining Room · Ahilyanagar & Pune",
    htmlPath: "/designs/carta-dispatch.html",
    caseStudyPath: "/work/carta-dispatch",
    badge: "Concept Design",
    frameBackground: "#F6F2E9",
  },
  {
    slug: "kinetix-biomechanics",
    title: "KINETIX Biomechanics Lab",
    subtitle: "Sports Physiotherapy & Force-Plate Lab · Pune & Mumbai",
    htmlPath: "/designs/kinetix-biomechanics.html",
    caseStudyPath: "/work/kinetix-biomechanics",
    badge: "Concept Design",
    frameBackground: "#0C0E10",
  },
];

export function getDesignDemo(slug: string): DesignDemo | null {
  return DESIGN_DEMOS.find((d) => d.slug === slug) ?? null;
}
