"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

const projects = [
  {
    slug: "cnsg-nursing",
    title: "Chaitanya Nursing School",
    subtitle: "CNSG Nursing · Maharashtra",
    category: "Web Platform",
    result: "Complete institutional admissions portal. Live enrollment applications active within 3 weeks of kickoff.",
    year: "2024",
    tags: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    accent: "#007AFF",
    initial: "CN",
    url: "https://www.cnsgnmnursing.org/",
    preview: "/previews/cnsg-nursing.png",
    large: true,
  },
  {
    slug: "digno-x",
    title: "DignoX Clinical AI",
    subtitle: "AI-Powered Medical Records",
    category: "AI Agent",
    result: "Autonomous LLM pipeline parsing multi-page clinical lab PDFs into structured diagnostic summaries.",
    year: "2024",
    tags: ["Python", "OpenAI", "FastAPI", "Vector DB"],
    accent: "#AF52DE",
    initial: "DX",
    url: null,
    large: false,
  },
  {
    slug: "attend-x",
    title: "AttendX Mobile",
    subtitle: "Cross-Platform School Attendance",
    category: "Mobile App",
    result: "Offline-first iOS & Android attendance tracking with realtime sync for educators across Maharashtra.",
    year: "2024",
    tags: ["React Native", "Expo", "Supabase", "SQLite"],
    accent: "#34C759",
    initial: "AX",
    url: null,
    large: false,
  },
  {
    slug: "sei-nursing",
    title: "Sant Eknath Nursing",
    subtitle: "SEI Nursing · Bhagur",
    category: "Web Platform",
    result: "INC-approved nursing institute digital portal featuring program curriculums, hostel tours, and inquiry CRM.",
    year: "2024",
    tags: ["Next.js", "Tailwind", "SEO", "Vercel"],
    accent: "#32ADE6",
    initial: "SE",
    url: "https://www.seinursing.org/",
    preview: "/previews/sei-nursing.png",
    large: false,
  },
  {
    slug: "pacific-nursing",
    title: "Swami Vivekanand Nursing",
    subtitle: "SVS Nursing · Sambhajinagar",
    category: "Web Platform",
    result: "GNM & ANM admissions portal with hospital affiliation directories and automated student applicant tracking.",
    year: "2024",
    tags: ["Next.js", "TypeScript", "SEO", "Vercel"],
    accent: "#FF9500",
    initial: "SV",
    url: "https://svsnursing.org/",
    preview: "/previews/svs-nursing.png",
    large: false,
  },
  {
    slug: "chaitanya-eng",
    title: "Chaitanya English School",
    subtitle: "CES & Junior College · Badnapur",
    category: "Web Platform",
    result: "Modern educational web presence unifying K-12 academics, junior college admissions, and campus facilities.",
    year: "2025",
    tags: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    accent: "#5856D6",
    initial: "CE",
    url: "https://www.chaitanyaengschool.org/",
    preview: "/previews/chaitanyaengschool.png",
    large: false,
  },
  {
    slug: "metro-nursing",
    title: "Late Arvind Gaikwad Nursing",
    subtitle: "LAGS Nursing · Sambhajinagar",
    category: "Web Platform",
    result: "Recognized nursing academy portal driving direct applicant conversions and verified prospectus downloads.",
    year: "2024",
    tags: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    accent: "#007AFF",
    initial: "LA",
    url: "https://www.lagsnursing.org/",
    preview: "/previews/lagsn-nursing.png",
    large: false,
  },
];

const conceptShowcases = [
  {
    slug: "wood-sand-cafe",
    subtitle: "Wood & Sand Cafe · Savedi, Ahilyanagar · 2026",
    title: "Luxury Editorial Cafe Redesign",
    description:
      "Explore our live interactive hospitality concept featuring pure-veg and category menu filters, a zero-commission WhatsApp table tray, day-to-night mood switcher, and agency Pitch Mode.",
    tags: ["Editorial UI", "Interactive Menu", "Table Tray", "Pitch Mode"],
    preview: "/previews/wood-sand-cafe.png",
    frameBg: "#F6F1EA",
    demoHref: "/demos/wood-sand-cafe",
  },
  {
    slug: "aaroha-atelier",
    subtitle: "Aaroha Atelier · Pune & Mumbai · 2026",
    title: "Architecture & Spatial Design Studio",
    description:
      "Explore an interactive residential architecture showcase with filterable project case studies, a 5-phase practice explorer, a live sq.ft. investment estimator, and Pitch Mode.",
    tags: ["Architecture UI", "Scope Estimator", "Case Archive", "Pitch Mode"],
    preview: "/previews/aaroha-atelier.png",
    frameBg: "#F6F3EE",
    demoHref: "/demos/aaroha-atelier",
  },
  {
    slug: "kinetix-sanctuary",
    subtitle: "KINETIX · Baner-Balewadi, Pune · 2026",
    title: "Performance & Recovery Sanctuary",
    description:
      "Explore a nocturnal athletic club concept featuring interactive training discipline labs, live schedule filters, a dynamic membership configurator, digital guest pass, and Pitch Mode.",
    tags: ["Nocturnal UI", "Membership Builder", "Live Schedule", "Pitch Mode"],
    preview: "/previews/kinetix-sanctuary.png",
    frameBg: "#0E0F10",
    demoHref: "/demos/kinetix-sanctuary",
  },
  {
    slug: "aurelia-residences",
    subtitle: "Aurelia Residences · Kalyani Nagar & KP, Pune · 2026",
    title: "Luxury Sky Villas & Real Estate Flagship",
    description:
      "Explore a sunlit limestone flagship featuring an interactive blueprint with clickable room hotspots, RERA typology breakdown, live EMI & yield calculator, and Pitch Mode.",
    tags: ["Real Estate UI", "Blueprint Hotspots", "EMI Calculator", "Pitch Mode"],
    preview: "/previews/aurelia-residences.png",
    frameBg: "#F5F2EC",
    demoHref: "/demos/aurelia-residences",
  },
  {
    slug: "solis-mobility",
    subtitle: "SOLIS Mobility · Pune & Mumbai · 2026",
    title: "Bespoke EV & Urban Mobility Sanctuary",
    description:
      "Explore an obsidian-and-copper automotive flagship featuring a 3-model EV fleet gallery, live paint swatches, on-road & EMI build configurator, private drive drawer, and Pitch Mode.",
    tags: ["Automotive UI", "Build Configurator", "Live Telemetry", "Pitch Mode"],
    preview: "/previews/solis-mobility.png",
    frameBg: "#0B0D0F",
    demoHref: "/demos/solis-mobility",
  },
  {
    slug: "vedanta-sanctuary",
    subtitle: "VEDANTA Sanctuary · Mulshi & Lonavala · 2026",
    title: "Sahyadri Wellness & Heritage Sanctuary",
    description:
      "Explore a biophilic wellness resort concept featuring seasonal villa editions, direct vs. OTA tariff comparison, a live stay & Ayurvedic ritual builder, and Pitch Mode.",
    tags: ["Wellness UI", "Itinerary Builder", "Direct Booking", "Pitch Mode"],
    preview: "/previews/vedanta-sanctuary.png",
    frameBg: "#F4EFE6",
    demoHref: "/demos/vedanta-sanctuary",
  },
  {
    slug: "lumina-botanicals",
    subtitle: "LÚMINA Botanicals · Mumbai & Pune · 2026",
    title: "Ayurvedic & Clinical Skincare Atelier",
    description:
      "Explore a sun-drenched apothecary flagship featuring active formulation spotlights, clinical dossier modals, a 3-step ritual bundle builder, apothecary bag drawer, and Pitch Mode.",
    tags: ["D2C Apothecary", "Ritual Builder", "Clinical Dossier", "Pitch Mode"],
    preview: "/previews/lumina-botanicals.png",
    frameBg: "#FAF6F0",
    demoHref: "/demos/lumina-botanicals",
  },
  {
    slug: "carta-dispatch",
    subtitle: "Carta Roast & Table · Ahilyanagar & Pune · 2026",
    title: "The Carta Dispatch Broadsheet",
    description:
      "Explore a broadsheet editorial roastery concept with cycling lead essays, a filterable roast & dining ledger, live WhatsApp order slip, table reservations, and Pitch Mode HUD.",
    tags: ["Broadsheet UI", "Menu Ledger", "Order Slip", "Pitch Mode"],
    preview: "/previews/carta-dispatch.png",
    frameBg: "#F6F2E9",
    demoHref: "/demos/carta-dispatch",
  },
  {
    slug: "kinetix-biomechanics",
    subtitle: "KINETIX Clinical Lab · Pune & Mumbai · 2026",
    title: "Sports Physio & Biomechanics Lab",
    description:
      "Explore an obsidian-and-volt sports physiotherapy flagship featuring live force-plate telemetry UI, a 30-second protocol matcher, diagnostic modalities, and Pitch Mode.",
    tags: ["Biomechanics UI", "Protocol Matcher", "Lab Booking", "Pitch Mode"],
    preview: "/previews/kinetix-biomechanics.png",
    frameBg: "#0C0E10",
    demoHref: "/demos/kinetix-biomechanics",
  },
];

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.25, 1, 0.5, 1] }}
      style={{ height: "100%" }}
    >
      <Link href={`/work/${project.slug}`} style={{ textDecoration: "none", display: "block", height: "100%" }}>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.22, ease: [0.25, 1, 0.5, 1] }}
          className="apple-card"
          style={{
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            borderRadius: project.large ? "var(--radius-2xl)" : "var(--radius-xl)",
          }}
        >
          {/* Card Preview Banner */}
          <div
            style={{
              height: project.large ? "260px" : "180px",
              background: project.preview
                ? "var(--color-bg-ink)"
                : `linear-gradient(135deg, color-mix(in srgb, ${project.accent} 15%, var(--color-bg-surface)) 0%, var(--color-bg-surface) 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {project.preview ? (
              <div style={{ position: "absolute", inset: 0 }}>
                <Image
                  src={project.preview}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes={project.large ? "100vw" : "(max-width: 768px) 100vw, 33vw"}
                  style={{
                    objectFit: "cover",
                    objectPosition: "top center",
                    transition: "transform 400ms ease",
                  }}
                  className="preview-img"
                  priority={project.large}
                />
              </div>
            ) : (
              /* Apple Icon Monogram */
              <div style={{ position: "relative", textAlign: "center" }}>
                <div
                  style={{
                    width: project.large ? "64px" : "48px",
                    height: project.large ? "64px" : "48px",
                    borderRadius: "14px",
                    background: project.accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 10px",
                    fontSize: project.large ? "22px" : "18px",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    fontFamily: "var(--font-display)",
                    boxShadow: `0 4px 16px ${project.accent}40`,
                  }}
                >
                  {project.initial}
                </div>
                <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--color-text-secondary)" }}>
                  {project.category}
                </div>
              </div>
            )}

            {/* Top Tag Badges */}
            <div
              style={{
                position: "absolute",
                top: "12px",
                left: "12px",
                display: "flex",
                gap: "6px",
                zIndex: 2,
              }}
            >
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: "var(--radius-full)",
                  background: "rgba(0, 0, 0, 0.65)",
                  backdropFilter: "blur(12px) saturate(180%)",
                  WebkitBackdropFilter: "blur(12px) saturate(180%)",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#FFFFFF",
                  letterSpacing: "0.02em",
                }}
              >
                {project.category}
              </span>
              {project.url && (
                <span
                  style={{
                    padding: "4px 8px",
                    borderRadius: "var(--radius-full)",
                    background: "rgba(52, 199, 89, 0.85)",
                    backdropFilter: "blur(12px)",
                    fontSize: "10px",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#FFF" }} />
                  Live
                </span>
              )}
            </div>

            {/* Apple Arrow glyph */}
            <div
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(12px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "13px",
                zIndex: 2,
              }}
            >
              ↗
            </div>
          </div>

          {/* Text Content */}
          <div style={{ padding: "24px", flex: 1, display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "12px", color: "var(--color-text-muted)", fontWeight: 500, marginBottom: "4px" }}>
              {project.subtitle} · {project.year}
            </div>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: project.large ? "22px" : "18px",
                fontWeight: 700,
                color: "var(--color-text-primary)",
                letterSpacing: "-0.02em",
                marginBottom: "8px",
                lineHeight: 1.25,
              }}
            >
              {project.title}
            </h3>

            <p
              style={{
                fontSize: "14px",
                color: "var(--color-text-secondary)",
                lineHeight: 1.55,
                marginBottom: "20px",
                flex: 1,
              }}
            >
              {project.result}
            </p>

            {/* Tech tags */}
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "11px",
                    fontWeight: 500,
                    padding: "3px 9px",
                    borderRadius: "var(--radius-sm)",
                    background: "color-mix(in srgb, var(--color-bg-surface) 80%, transparent)",
                    color: "var(--color-text-secondary)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

export function FeaturedWork() {
  const large = projects.filter((p) => p.large);
  const rest = projects.filter((p) => !p.large);

  return (
    <section
      id="work"
      style={{
        background: "var(--color-bg-surface)",
        paddingBlock: "var(--section-gap)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <div className="container">
        {/* Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            alignItems: "flex-end",
            marginBottom: "52px",
            borderBottom: "1px solid var(--color-border)",
            paddingBottom: "36px",
          }}
          className="work-header"
        >
          <div>
            <SectionLabel number="02">Featured Builds</SectionLabel>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-display)",
                fontWeight: 700,
                letterSpacing: "var(--tracking-display)",
                color: "var(--color-text-primary)",
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              Real products. Real outcomes.
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              gap: "20px",
            }}
          >
            <p
              style={{
                fontSize: "16px",
                color: "var(--color-text-secondary)",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              A selection of recent systems built for founders, medical colleges, and institutions across India.
            </p>
            <Link
              href="/work"
              className="btn-apple-secondary"
              style={{ alignSelf: "flex-start", fontSize: "14px", padding: "10px 20px" }}
            >
              Browse all case studies <span>→</span>
            </Link>
          </div>
        </div>

        {/* Featured large card */}
        {large[0] && (
          <div style={{ marginBottom: "24px" }}>
            <ProjectCard project={large[0]} index={0} />
          </div>
        )}

        {/* Grid of 6 remaining projects */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
          }}
          className="work-grid"
        >
          {rest.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i + 1} />
          ))}
        </div>

        {/* Interactive Design Concept Spotlights */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
            marginTop: "24px",
          }}
          className="concept-grid"
        >
          {conceptShowcases.map((concept, i) => (
            <motion.div
              key={concept.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 1, 0.5, 1] }}
              className="apple-card"
              style={{
                overflow: "hidden",
                borderRadius: "var(--radius-2xl)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: "220px",
                  background: concept.frameBg,
                  overflow: "hidden",
                }}
              >
                <Image
                  src={concept.preview}
                  alt={`${concept.title} interactive design preview`}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{
                    objectFit: "cover",
                    objectPosition: "top center",
                    transition: "transform 400ms ease",
                  }}
                  className="preview-img"
                />
                <div
                  style={{
                    position: "absolute",
                    top: "14px",
                    left: "14px",
                    display: "flex",
                    gap: "6px",
                  }}
                >
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: "var(--radius-full)",
                      background: "rgba(0, 0, 0, 0.65)",
                      backdropFilter: "blur(12px) saturate(180%)",
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "#FFFFFF",
                    }}
                  >
                    Design Concept
                  </span>
                  <span
                    style={{
                      padding: "4px 9px",
                      borderRadius: "var(--radius-full)",
                      background: "rgba(52, 199, 89, 0.88)",
                      backdropFilter: "blur(12px)",
                      fontSize: "10px",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#FFF" }} />
                    Interactive
                  </span>
                </div>
              </div>

              <div
                style={{
                  padding: "24px 28px 28px",
                  display: "flex",
                  flexDirection: "column",
                  flex: 1,
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    color: "var(--color-text-muted)",
                    fontWeight: 500,
                    marginBottom: "6px",
                  }}
                >
                  {concept.subtitle}
                </div>

                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "21px",
                    fontWeight: 700,
                    color: "var(--color-text-primary)",
                    letterSpacing: "-0.02em",
                    marginBottom: "8px",
                    lineHeight: 1.25,
                  }}
                >
                  {concept.title}
                </h3>

                <p
                  style={{
                    fontSize: "14px",
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.55,
                    marginBottom: "18px",
                    flex: 1,
                  }}
                >
                  {concept.description}
                </p>

                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "20px" }}>
                  {concept.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "11px",
                        fontWeight: 500,
                        padding: "3px 9px",
                        borderRadius: "var(--radius-sm)",
                        background: "color-mix(in srgb, var(--color-bg-surface) 80%, transparent)",
                        color: "var(--color-text-secondary)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <Link
                    href={concept.demoHref}
                    className="btn-apple-primary"
                    style={{ fontSize: "13px", padding: "10px 18px" }}
                  >
                    Launch Live Design ↗
                  </Link>
                  <Link
                    href={`/work/${concept.slug}`}
                    className="btn-apple-secondary"
                    style={{ fontSize: "13px", padding: "10px 16px" }}
                  >
                    Case Study
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .apple-card:hover .preview-img {
          transform: scale(1.03);
        }
        @media (max-width: 900px) {
          .work-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 18px !important; }
          .concept-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 18px !important; }
        }
        @media (max-width: 640px) {
          .work-grid { grid-template-columns: 1fr !important; }
          .concept-grid { grid-template-columns: 1fr !important; }
          .work-header { grid-template-columns: 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </section>
  );
}
