"use client";

import { useState } from "react";
import { profile } from "../project-data";

const focusTabs = [
  {
    id: "saas",
    label: "SaaS & Portals",
    headline: "Multi-role interfaces built for real workflows",
    detail:
      "Customer, reseller, and superadmin dashboards with search, filtering, validation feedback, and REST API data flows.",
    stack: ["React.js", "Angular", "REST APIs", "UBL XML"],
    example: "Veutel E-Invoicing Portal",
    metricLabel: "Portal Scope",
    metricValue: "8 Modules · 3 Roles",
  },
  {
    id: "cms",
    label: "Headless CMS",
    headline: "Next.js frontends connected to Strapi CMS",
    detail:
      "Dynamic page templates, structured CMS schemas, responsive landing systems, and technical SEO improvements.",
    stack: ["Next.js", "Strapi CMS", "REST APIs", "SEO"],
    example: "Business Integra · Moderniza · CableWeave",
    metricLabel: "Architecture",
    metricValue: "Strapi → REST → Next.js",
  },
  {
    id: "web",
    label: "UI & Websites",
    headline: "Fast business sites, themes & maintenance",
    detail:
      "Cross-browser business sites alongside customized WordPress themes, plugins, MySQL tuning, and malware recovery.",
    stack: ["Next.js + Strapi", "WordPress", "Tailwind CSS", "PHP / MySQL"],
    example: "WordPress Sites · Maintenance",
    metricLabel: "Focus",
    metricValue: "Responsive · Cross-Browser",
  },
] as const;

export function HeroShowcase() {
  const [activeId, setActiveId] = useState<(typeof focusTabs)[number]["id"]>("saas");
  const activeTab = focusTabs.find((tab) => tab.id === activeId) ?? focusTabs[0];

  return (
    <div className="relative">
      {/* Decorative soft glow behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-br from-[#3b52e5]/12 via-transparent to-[#e8684d]/12 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[24px] border border-[#dfd9cd] bg-[#fffdf9] p-6 shadow-[0_24px_60px_-24px_rgba(20,30,48,0.16)] sm:p-7">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ece7dc] pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e8684d]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#eab308]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
            <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6d7689]">
              profile.tsx
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef1fd] px-2.5 py-1 font-mono text-[11px] font-medium text-[#3b52e5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3b52e5]" />
            {profile.location} · {profile.visaStatus}
          </span>
        </div>

        {/* Interactive Focus Switcher */}
        <div
          className="mt-5 grid grid-cols-3 gap-1.5 rounded-xl bg-[#f3efe7] p-1"
          role="tablist"
          aria-label="Engineering focus areas"
        >
          {focusTabs.map((tab) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(tab.id)}
                className={`rounded-lg px-2.5 py-2 text-xs font-medium transition-all ${
                  isSelected
                    ? "bg-[#fffdf9] text-[#141e30] shadow-sm"
                    : "text-[#5a6478] hover:text-[#141e30]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content */}
        <div className="mt-5 rounded-2xl border border-[#ece7dc] bg-[#faf8f4] p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#3b52e5]">
              {activeTab.metricLabel}
            </span>
            <span className="font-mono text-[11px] font-medium text-[#141e30]">
              {activeTab.metricValue}
            </span>
          </div>

          <h2 className="mt-2.5 font-serif text-2xl leading-snug text-[#141e30]">
            {activeTab.headline}
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-[#5a6478]">
            {activeTab.detail}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {activeTab.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#dfd9cd] bg-[#fffdf9] px-2.5 py-1 font-mono text-[11px] text-[#141e30]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Summary Bar */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#ece7dc] pt-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7a8294]">
              Current / Recent
            </p>
            <p className="mt-1 text-xs font-semibold text-[#141e30]">
              Xmedia Solutions
            </p>
            <p className="text-[11px] text-[#5a6478]">Nov 29, 2024 – Oct 2026</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7a8294]">
              Selected Highlight
            </p>
            <p className="mt-1 text-xs font-semibold text-[#141e30]">
              {activeTab.example}
            </p>
            <p className="text-[11px] text-[#5a6478]">2 yrs frontend delivery</p>
          </div>
        </div>
      </div>
    </div>
  );
}
