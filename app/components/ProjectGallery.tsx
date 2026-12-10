"use client";

import Link from "next/link";
import { useState } from "react";
import {
  maintainedSites,
  projects,
  type ProjectCategory,
} from "../project-data";
import { ProjectArtwork } from "./ProjectArtwork";

const filters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects (5)" },
  { id: "saas", label: "React & Angular" },
  { id: "nextjs", label: "Next.js + Strapi" },
  { id: "wordpress", label: "WordPress / PHP" },
];

export function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div>
      {/* Filter Bar */}
      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects by technology"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={isActive}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b52e5] ${
                isActive
                  ? "bg-[#141e30] text-[#faf8f4] shadow-sm"
                  : "border border-[#dfd9cd] bg-[#fffdf9] text-[#5a6478] hover:border-[#3b52e5] hover:text-[#141e30]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Responsive Project Grid (1 featured wide + 2x2 grid when showing All) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => {
          const isFeaturedWide = project.featured && activeFilter === "all";
          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              aria-label={`View ${project.name} ${project.briefMode ? "project brief" : "case study"}`}
              className={`group flex flex-col overflow-hidden rounded-[24px] border border-[#e3ddd1] bg-[#fffdf9] transition-all duration-300 hover:-translate-y-1 hover:border-[#c8c0b0] hover:shadow-[0_22px_48px_-22px_rgba(20,30,48,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b52e5] ${
                isFeaturedWide ? "md:col-span-2 md:grid md:grid-cols-[1.08fr_1fr]" : ""
              }`}
            >
              <div className={isFeaturedWide ? "h-full [&>div]:h-full [&>div]:min-h-[260px]" : ""}>
                <ProjectArtwork
                  slug={project.slug}
                  number={project.number}
                  accent={project.accent}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5a6478]">
                      {project.type}
                    </span>
                    {project.featured && (
                      <span className="rounded-full bg-[#eef1fd] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#3b52e5]">
                        Featured · 8 Modules
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 font-serif text-[26px] leading-tight tracking-tight text-[#141e30] sm:text-[30px]">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5a6478] sm:text-[15px]">
                    {project.description}
                  </p>

                  {isFeaturedWide && (
                    <ul className="mt-4 grid grid-cols-1 gap-1.5 text-xs text-[#3f495d] sm:grid-cols-2">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3b52e5]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#efeae0] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#e5e0d5] bg-[#faf8f4] px-2.5 py-1 font-mono text-[11px] text-[#3f495d]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141e30] transition-colors group-hover:text-[#3b52e5]">
                    <span>{project.briefMode ? "Project brief" : "Case study"}</span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#d9d3c7] transition-all group-hover:border-[#3b52e5] group-hover:bg-[#3b52e5] group-hover:text-white"
                    >
                      →
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Live Production Websites Maintained & Recovered */}
      <div className="mt-12 rounded-[24px] border border-[#e3ddd1] bg-[#fffdf9] p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#efeae0] pb-5">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#3b52e5]">
              Migrations, Support &amp; Security
            </span>
            <h3 className="mt-1.5 font-serif text-2xl text-[#141e30] sm:text-[28px]">
              Production websites migrated, maintained &amp; secured
            </h3>
          </div>
          <p className="max-w-[440px] text-xs leading-relaxed text-[#5a6478] sm:text-[13px]">
            Production websites spanning WordPress-to-Next.js + Strapi CMS conversions
            (files &amp; DB import), ongoing site maintenance, and malware cleanup.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {maintainedSites.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[#ece7dc] bg-[#faf8f4] p-5"
            >
              <h4 className="font-serif text-lg font-medium text-[#141e30]">
                {group.stackLabel}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#5a6478]">
                {group.scopeNote}
              </p>

              <ul className="mt-4 space-y-2">
                {group.sites.map((site) => (
                  <li
                    key={site.name}
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#e5e0d5] bg-[#fffdf9] px-3 py-2"
                  >
                    <span className="font-mono text-xs font-medium text-[#141e30]">
                      {site.name}
                    </span>
                    {site.highlight ? (
                      <span className="shrink-0 rounded-full bg-[#fde9e2] px-2 py-0.5 font-mono text-[10px] font-medium text-[#c94e35]">
                        {site.highlight}
                      </span>
                    ) : group.id === "nextjs-strapi" ? (
                      <span className="shrink-0 rounded-full bg-[#eef1fd] px-2 py-0.5 font-mono text-[10px] font-medium text-[#3b52e5]">
                        {site.role}
                      </span>
                    ) : (
                      <span className="shrink-0 font-mono text-[10px] text-[#6d7689]">
                        {site.role}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
