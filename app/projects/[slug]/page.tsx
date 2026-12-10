import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "../../components/Navbar";
import { ProjectArtwork } from "../../components/ProjectArtwork";
import { maintainedSites, profile, projects } from "../../project-data";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found | Yuvaraj H" };
  return {
    title: `${project.name} | Yuvaraj H`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const nextProject = projects[(index + 1) % projects.length];
  const totalCount = String(projects.length).padStart(2, "0");

  return (
    <div className="case-study bg-[#faf8f4] text-[#141e30]">
      <Navbar basePath="/" />

      <main>
        <header className="case-hero section-wrap">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link className="case-back !mb-0" href="/#work">
              <span aria-hidden="true">←</span> Back to selected work
            </Link>

            {/* Quick Work Tab Switcher across all 5 projects */}
            <nav
              aria-label="Switch between project case studies"
              className="flex flex-wrap items-center gap-1.5"
            >
              {projects.map((item) => {
                const isCurrent = item.slug === project.slug;
                return (
                  <Link
                    key={item.slug}
                    href={`/projects/${item.slug}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`rounded-full px-3 py-1.5 font-mono text-[11px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b52e5] ${
                      isCurrent
                        ? "bg-[#141e30] font-medium text-[#faf8f4] shadow-xs"
                        : "border border-[#dfd9cd] bg-[#fffdf9] text-[#5a6478] hover:border-[#3b52e5] hover:text-[#141e30]"
                    }`}
                  >
                    {item.number} · {item.shortName}
                  </Link>
                );
              })}
            </nav>
          </div>

          <p className="eyebrow">
            PROJECT {project.number} / {totalCount} · {project.type}
          </p>
          <h1>{project.name}</h1>
          <p className="case-deck">{project.description}</p>

          <div className="case-meta">
            <div>
              <span>MY ROLE</span>
              <p>{project.role}</p>
            </div>
            <div>
              <span>TECH STACK</span>
              <p>{project.tags.join(" · ")}</p>
            </div>
            <div>
              <span>KEY FOCUS</span>
              <p>{project.highlights[0]}</p>
            </div>
          </div>

          <div className="group mt-10 overflow-hidden rounded-[24px] border border-[#e3ddd1] bg-[#fffdf9] shadow-[0_20px_50px_-24px_rgba(20,30,48,0.16)]">
            <ProjectArtwork
              slug={project.slug}
              number={project.number}
              accent={project.accent}
            />
          </div>
        </header>

        {project.briefMode ? (
          /* Streamlined, crisp one-screen brief for Business Integra, Moderniza & CableWeave */
          <div className="section-wrap pb-20 pt-6">
            <div className="grid grid-cols-1 gap-10 border-t border-[#e5e0d5] pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <p className="eyebrow">01 — PROJECT SUMMARY</p>
                <h2 className="font-serif text-[32px] leading-[1.1] tracking-tight text-[#141e30] sm:text-[40px]">
                  {project.slug === "business-integra" ? (
                    <>
                      Structured Strapi content in{" "}
                      <em className="italic text-[#3b52e5]">Next.js.</em>
                    </>
                  ) : project.slug === "moderniza" ? (
                    <>
                      Landing pages built for{" "}
                      <em className="italic text-[#3b52e5]">clarity &amp; SEO.</em>
                    </>
                  ) : (
                    <>
                      Fast, cross-browser{" "}
                      <em className="italic text-[#3b52e5]">Next.js &amp; Strapi.</em>
                    </>
                  )}
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-[#3f495d]">
                  {project.overview}
                </p>

                <div className="mt-8 border-t border-[#e5e0d5] pt-6">
                  <p className="eyebrow">KEY TAKEAWAYS</p>
                  <ul className="space-y-3">
                    {project.lessons.map((lesson, idx) => (
                      <li key={lesson} className="flex items-start gap-3">
                        <span className="mt-1 font-mono text-xs text-[#3b52e5]">
                          0{idx + 1}
                        </span>
                        <span className="font-serif text-lg text-[#141e30]">
                          {lesson}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <p className="eyebrow">02 — WHAT I BUILT</p>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {project.deliverables.slice(0, 4).map((item, idx) => (
                    <article
                      key={item.name}
                      className="rounded-2xl border border-[#e3ddd1] bg-[#fffdf9] p-5 transition-colors hover:border-[#c8c0b0]"
                    >
                      <span className="font-mono text-[10px] tracking-[0.12em] text-[#3b52e5]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-2 font-serif text-xl text-[#141e30]">
                        {item.name}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5a6478]">
                        {item.detail}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Compact 4-step workflow */}
            <div className="mt-14 border-t border-[#e5e0d5] pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">03 — WORKFLOW &amp; ARCHITECTURE</p>
                  <h2 className="font-serif text-3xl text-[#141e30]">
                    How the pieces fit together.
                  </h2>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#dfd9cd] bg-[#fffdf9] px-3 py-1 font-mono text-[11px] text-[#3f495d]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {project.architectureSteps.map((step, idx) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-[#e0e3f6] bg-[#f2f3fc] p-5"
                  >
                    <span className="font-mono text-[10px] tracking-[0.12em] text-[#3b52e5]">
                      STEP 0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-serif text-lg font-medium text-[#141e30]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5a6478]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Deep-dive case study for Veutel E-Invoicing Portal & WordPress Business Websites */
          <div className="case-content section-wrap">
            <aside className="case-aside" aria-label="Case study sections">
              <span>IN THIS PROJECT</span>
              <a href="#overview">Overview</a>
              <a href="#deliverables">
                {project.slug === "veutel-e-invoicing-portal"
                  ? "Modules"
                  : "Work covered"}
              </a>
              {project.slug === "wordpress-business-websites" && (
                <a href="#sites-maintained">Sites maintained</a>
              )}
              <a href="#challenge">The challenge</a>
              <a href="#approach">The approach</a>
              <a href="#architecture">Architecture</a>
              <a href="#toolset">Toolset</a>
              <a href="#outcome">Outcome</a>
            </aside>

            <div className="case-story">
              <section id="overview">
                <p className="eyebrow">01 — OVERVIEW</p>
                <h2>
                  {project.slug === "veutel-e-invoicing-portal" ? (
                    <>
                      Electronic invoicing, across <em>every step.</em>
                    </>
                  ) : (
                    <>
                      Development, maintenance and <em>recovery.</em>
                    </>
                  )}
                </h2>
                <p>{project.overview}</p>
              </section>

              <section id="deliverables">
                <p className="eyebrow">
                  {project.slug === "veutel-e-invoicing-portal"
                    ? "PRODUCT SCOPE · 8 MODULES"
                    : "WORK COVERED · MULTIPLE PRODUCTION SITES"}
                </p>
                <h2>
                  {project.slug === "veutel-e-invoicing-portal" ? (
                    <>
                      Connected invoice <em>workflows.</em>
                    </>
                  ) : (
                    <>
                      From page builder to <em>database.</em>
                    </>
                  )}
                </h2>
                <p className="case-module-intro">
                  {project.slug === "veutel-e-invoicing-portal"
                    ? "I worked across these product areas, building and refining interface features, integrating API data, and supporting invoice-related user flows."
                    : "A mix of ongoing site work and hands-on troubleshooting across development, hosting, security, performance, and migrations."}
                </p>

                <div className="module-grid">
                  {project.deliverables.map((item, itemIndex) => (
                    <article key={item.name}>
                      <span>0{itemIndex + 1}</span>
                      <h3>{item.name}</h3>
                      <p>{item.detail}</p>
                    </article>
                  ))}
                </div>

                {project.slug === "wordpress-business-websites" && (
                  <div className="wordpress-gallery">
                    <figure>
                      <Image
                        src="/cpanel-file-manager.jpeg"
                        alt="cPanel File Manager showing account folders and file permissions"
                        width={2326}
                        height={1500}
                        sizes="(max-width: 800px) 100vw, 720px"
                      />
                      <figcaption>
                        cPanel File Manager, relevant to website file management,
                        directory permissions, and hosting maintenance.
                      </figcaption>
                    </figure>
                    <figure>
                      <Image
                        src="/wordpress-database-tools.jpeg"
                        alt="phpMyAdmin database interface with a list of database tables"
                        width={1544}
                        height={855}
                        sizes="(max-width: 800px) 100vw, 720px"
                      />
                      <figcaption>
                        phpMyAdmin database view, illustrating the MySQL tools used for
                        database inspection and troubleshooting.
                      </figcaption>
                    </figure>
                  </div>
                )}
              </section>

              {project.slug === "wordpress-business-websites" && (
                <section id="sites-maintained">
                  <p className="eyebrow">PRODUCTION EXPERIENCE · LIVE SITES</p>
                  <h2>
                    Websites migrated, maintained &amp; <em>secured.</em>
                  </h2>
                  <p className="case-module-intro">
                    Production websites spanning WordPress-to-Next.js + Strapi CMS
                    conversions (files &amp; DB import), ongoing site maintenance, and
                    malware/virus cleanup.
                  </p>
                  <div className="mt-6 space-y-4">
                    {maintainedSites.map((group) => (
                      <div
                        key={group.id}
                        className="rounded-2xl border border-[#e3ddd1] bg-[#fffdf9] p-5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-serif text-xl text-[#141e30]">
                            {group.stackLabel}
                          </h3>
                          <span className="text-xs text-[#5a6478]">
                            {group.scopeNote}
                          </span>
                        </div>
                        <div className="mt-3.5 flex flex-wrap gap-2">
                          {group.sites.map((site) => (
                            <span
                              key={site.name}
                              className="inline-flex items-center gap-2 rounded-full border border-[#e5e0d5] bg-[#faf8f4] px-3 py-1.5 font-mono text-xs text-[#141e30]"
                            >
                              <span>{site.name}</span>
                              {site.highlight && (
                                <span className="rounded-full bg-[#fde9e2] px-2 py-0.5 text-[10px] font-medium text-[#c94e35]">
                                  {site.highlight}
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <section id="challenge">
                <p className="eyebrow">02 — THE CHALLENGE</p>
                <h2>
                  {project.slug === "wordpress-business-websites" ? (
                    <>
                      Troubleshoot across the whole <em>stack.</em>
                    </>
                  ) : (
                    <>
                      Make complex workflows feel <em>understandable.</em>
                    </>
                  )}
                </h2>
                <p>{project.challenge}</p>
              </section>

              <section id="approach">
                <p className="eyebrow">03 — THE APPROACH</p>
                <h2>
                  {project.slug === "veutel-e-invoicing-portal" ? (
                    <>
                      Three portals. One connected <em>platform.</em>
                    </>
                  ) : (
                    <>
                      Find the cause. Restore the <em>experience.</em>
                    </>
                  )}
                </h2>
                <p>{project.approach}</p>

                {project.slug === "veutel-e-invoicing-portal" && (
                  <>
                    <div className="portal-grid" aria-label="Veutel portal audiences">
                      <article>
                        <span>01 / CUSTOMER</span>
                        <h3>Customer portal</h3>
                        <p>
                          A dedicated portal for customers to manage invoices, search
                          records, and track validation states.
                        </p>
                      </article>
                      <article>
                        <span>02 / RESELLER</span>
                        <h3>Reseller portal</h3>
                        <p>
                          A separate workspace for reseller users and their partner-facing
                          billing tasks.
                        </p>
                      </article>
                      <article>
                        <span>03 / PLATFORM</span>
                        <h3>Superadmin portal</h3>
                        <p>
                          An administrative portal for overseeing platform-wide operations
                          and reporting.
                        </p>
                      </article>
                    </div>
                    <div className="integration-note">
                      <span>REACT.JS · ANGULAR · REST API INTEGRATION</span>
                      <p>
                        I developed frontend modules for invoice management and
                        self-billing, implemented invoice search and filtering, and
                        integrated REST APIs across portals—working with UBL XML data and
                        validation feedback.
                      </p>
                    </div>
                  </>
                )}

                <div className="case-principles">
                  {project.lessons.map((lesson, lessonIndex) => (
                    <div key={lesson}>
                      <span>0{lessonIndex + 1}</span>
                      <p>{lesson}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="architecture">
                <p className="eyebrow">
                  {project.slug === "veutel-e-invoicing-portal"
                    ? "TECHNICAL ARCHITECTURE · CONCEPTUAL"
                    : "ARCHITECTURE & DATA FLOW"}
                </p>
                <h2>
                  {project.slug === "veutel-e-invoicing-portal" ? (
                    <>
                      From interface to electronic <em>exchange.</em>
                    </>
                  ) : (
                    <>
                      From WordPress maintenance to <em>headless Next.js.</em>
                    </>
                  )}
                </h2>
                <p className="case-module-intro">
                  {project.slug === "veutel-e-invoicing-portal"
                    ? "This simplified view describes the project concepts and my frontend work. It is not a verified internal Veutel deployment diagram; the exact backend and Access Point implementation should be confirmed before presenting them as project components."
                    : "How themes, hosting, database tuning, and headless migrations fit together."}
                </p>

                <div className="architecture-flow">
                  {project.architectureSteps.map((step, stepIndex) => (
                    <div key={step.title}>
                      <span>STEP 0{stepIndex + 1}</span>
                      <h3>{step.title}</h3>
                      <p>{step.detail}</p>
                    </div>
                  ))}
                </div>

                {project.slug === "veutel-e-invoicing-portal" && (
                  <figure className="peppol-figure">
                    <Image
                      src="/peppol.jpeg"
                      alt="Conceptual illustration of a PEPPOL e-invoice exchange between a sender and receiver through access points and address lookup"
                      width={1656}
                      height={1024}
                      sizes="(max-width: 800px) 100vw, 720px"
                    />
                    <figcaption>
                      General PEPPOL exchange illustration. This explains the network
                      concept and is not a verified diagram of Veutel&apos;s deployed
                      infrastructure.
                    </figcaption>
                  </figure>
                )}
              </section>

              <section id="toolset">
                <p className="eyebrow">TOOLS &amp; TECHNOLOGIES</p>
                <h2>
                  Technical stack &amp; <em>implementation details.</em>
                </h2>
                <div className="toolset !mt-4">
                  {project.toolsetRows.map(([category, tools]) => (
                    <div key={category}>
                      <h3>{category}</h3>
                      <p>{tools}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="outcome">
                <p className="eyebrow">04 — OUTCOME</p>
                <h2>
                  {project.slug === "veutel-e-invoicing-portal" ? (
                    <>
                      Frontend contribution to an end-to-end <em>invoice platform.</em>
                    </>
                  ) : (
                    <>
                      Practical fixes across the full <em>site lifecycle.</em>
                    </>
                  )}
                </h2>
                <p>{project.outcome}</p>
              </section>
            </div>
          </div>
        )}

        <section className="case-next">
          <div className="section-wrap">
            <p className="eyebrow">NEXT PROJECT · {nextProject.number}</p>
            <Link href={`/projects/${nextProject.slug}`}>
              <span>{nextProject.name}</span>
              <b aria-hidden="true">↗</b>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e5e0d5] bg-[#faf8f4]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 py-7 text-xs text-[#5a6478] sm:px-8 lg:px-12">
          <Link className="font-serif text-lg text-[#141e30]" href="/#home">
            Yuvaraj H
          </Link>
          <p>
            {profile.role} · {profile.location}
          </p>
          <Link
            className="font-medium text-[#141e30] transition-colors hover:text-[#3b52e5]"
            href="/#work"
          >
            All projects ↑
          </Link>
        </div>
      </footer>
    </div>
  );
}
