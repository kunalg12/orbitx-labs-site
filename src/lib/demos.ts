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
];

export function getDesignDemo(slug: string): DesignDemo | null {
  return DESIGN_DEMOS.find((d) => d.slug === slug) ?? null;
}
