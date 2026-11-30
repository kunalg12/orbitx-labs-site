export interface DesignDemo {
  slug: string;
  title: string;
  subtitle: string;
  htmlPath: string;
  caseStudyPath: string;
  badge: string;
}

export const DESIGN_DEMOS: DesignDemo[] = [
  {
    slug: "wood-sand-cafe",
    title: "Wood & Sand Cafe",
    subtitle: "Luxury Editorial Redesign · Ahilyanagar",
    htmlPath: "/designs/wood-sand-cafe.html",
    caseStudyPath: "/work/wood-sand-cafe",
    badge: "Concept Design",
  },
];

export function getDesignDemo(slug: string): DesignDemo | null {
  return DESIGN_DEMOS.find((d) => d.slug === slug) ?? null;
}
