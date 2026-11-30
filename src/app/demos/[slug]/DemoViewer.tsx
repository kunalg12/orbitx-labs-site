"use client";

import { useState } from "react";
import Link from "next/link";
import type { DesignDemo } from "@/lib/demos";

type ViewportMode = "desktop" | "tablet" | "mobile";

const VIEWPORT_WIDTHS: Record<ViewportMode, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

const VIEWPORT_LABELS: { id: ViewportMode; label: string }[] = [
  { id: "desktop", label: "Desktop" },
  { id: "tablet", label: "Tablet" },
  { id: "mobile", label: "Mobile" },
];

export function DemoViewer({ demo }: { demo: DesignDemo }) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");

  const isConstrained = viewport !== "desktop";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        width: "100%",
        background: "var(--color-bg-surface)",
        overflow: "hidden",
      }}
    >
      {/* OrbitX Labs Frosted Preview Bar */}
      <header
        style={{
          height: "56px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          padding: "0 clamp(14px, 3vw, 24px)",
          background: "color-mix(in srgb, var(--color-bg-base) 88%, transparent)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          borderBottom: "1px solid var(--color-border)",
          zIndex: 20,
        }}
      >
        {/* Left: Back + Title */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
          <Link
            href={demo.caseStudyPath}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 12px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--color-border)",
              background: "var(--color-bg-surface)",
              color: "var(--color-text-primary)",
              fontSize: "12px",
              fontWeight: 600,
              fontFamily: "var(--font-body)",
              textDecoration: "none",
              flexShrink: 0,
              transition: "border-color 150ms ease",
            }}
          >
            ← Back
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "14px",
                fontWeight: 700,
                color: "var(--color-text-primary)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {demo.title}
            </span>
            <span
              className="demo-badge-hide"
              style={{
                padding: "3px 9px",
                borderRadius: "var(--radius-full)",
                background: "var(--color-accent-light)",
                color: "var(--color-accent)",
                fontSize: "11px",
                fontWeight: 600,
                fontFamily: "var(--font-body)",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {demo.badge}
            </span>
          </div>
        </div>

        {/* Center: Viewport Switcher */}
        <div
          className="demo-viewport-switch"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "3px",
            padding: "3px",
            borderRadius: "var(--radius-full)",
            background: "var(--color-bg-surface)",
            border: "1px solid var(--color-border)",
            flexShrink: 0,
          }}
        >
          {VIEWPORT_LABELS.map((item) => {
            const active = viewport === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewport(item.id)}
                style={{
                  padding: "5px 12px",
                  borderRadius: "var(--radius-full)",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: active ? 600 : 500,
                  fontFamily: "var(--font-body)",
                  background: active ? "var(--color-accent)" : "transparent",
                  color: active ? "#FFFFFF" : "var(--color-text-secondary)",
                  transition: "all 150ms ease",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Right: External + Contact CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <a
            href={demo.htmlPath}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              padding: "6px 12px",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--color-border)",
              background: "transparent",
              color: "var(--color-text-primary)",
              fontSize: "12px",
              fontWeight: 600,
              fontFamily: "var(--font-body)",
              textDecoration: "none",
            }}
          >
            Fullscreen ↗
          </a>
          <Link
            href="/contact"
            className="btn-apple-primary demo-cta-hide"
            style={{
              fontSize: "12px",
              padding: "6px 14px",
            }}
          >
            Build similar
          </Link>
        </div>
      </header>

      {/* Responsive Frame Stage */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "stretch",
          padding: isConstrained ? "20px 16px" : "0",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: VIEWPORT_WIDTHS[viewport],
            maxWidth: "100%",
            height: "100%",
            borderRadius: isConstrained ? "20px" : "0",
            overflow: "hidden",
            border: isConstrained ? "1px solid var(--color-border-strong)" : "none",
            boxShadow: isConstrained ? "var(--shadow-float)" : "none",
            background: demo.frameBackground ?? "#F6F1EA",
            transition: "width 280ms cubic-bezier(0.25, 1, 0.5, 1), border-radius 280ms ease",
          }}
        >
          <iframe
            src={demo.htmlPath}
            title={`${demo.title} — Interactive Design Preview`}
            style={{
              width: "100%",
              height: "100%",
              border: "none",
              display: "block",
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .demo-viewport-switch { display: none !important; }
          .demo-badge-hide { display: none !important; }
        }
        @media (max-width: 520px) {
          .demo-cta-hide { display: none !important; }
        }
      `}</style>
    </div>
  );
}
