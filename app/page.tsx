import { CopyEmailButton } from "./components/CopyEmailButton";
import { HeroShowcase } from "./components/HeroShowcase";
import { Navbar } from "./components/Navbar";
import { ProjectGallery } from "./components/ProjectGallery";
import {
  certification,
  education,
  experience,
  profile,
  skillGroups,
} from "./project-data";

function SkillIcon({ id }: { id: string }) {
  switch (id) {
    case "frontend":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <rect
            x="2.5"
            y="3.5"
            width="15"
            height="13"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M2.5 7.5h15" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="m7.5 10.5-2 1.8 2 1.7m5-3.5 2 1.8-2 1.7"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "languages":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <path
            d="M6.5 6 3 10l3.5 4M13.5 6 17 10l-3.5 4M11 4.5 9 15.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "cms":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <rect
            x="3"
            y="3"
            width="6"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect
            x="11"
            y="3"
            width="6"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <rect
            x="3"
            y="11"
            width="14"
            height="6"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "database":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <ellipse
            cx="10"
            cy="5.5"
            rx="6"
            ry="2.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M4 5.5v9c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5v-9"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M4 10c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "integration":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <circle cx="5" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="15" cy="5.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="15" cy="14.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M7 9.1 13 6.4M7 10.9l6 2.7"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
          <path
            d="M12.5 4.2a4 4 0 0 0-4.9 4.9L4 12.7a1.5 1.5 0 0 0 2.1 2.1l3.6-3.6a4 4 0 0 0 4.9-4.9l-2.1 2.1-2-2 2-2.2Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default function Home() {
  const currentJob = experience[0];

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#141e30]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section id="home" className="hero-grid-bg border-b border-[#e5e0d5]">
          <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-12 lg:pt-20">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#dfd9cd] bg-[#fffdf9] px-3.5 py-1.5 text-xs font-medium text-[#3f495d] shadow-xs">
                  <span
                    className="status-pulse h-2 w-2 rounded-full bg-[#e8684d]"
                    aria-hidden="true"
                  />
                  <span>
                    Available for Frontend Roles · {profile.location} ({profile.visaStatus})
                  </span>
                </div>

                <h1 className="mt-6 font-serif text-[44px] leading-[1.03] tracking-[-0.03em] text-[#141e30] sm:text-[60px] lg:text-[68px]">
                  Building{" "}
                  <span className="italic text-[#3b52e5]">clear, responsive</span>{" "}
                  interfaces for the web.
                </h1>

                <p className="mt-6 max-w-[560px] text-base leading-[1.7] text-[#5a6478] sm:text-[17px]">
                  I&apos;m <strong className="font-semibold text-[#141e30]">Yuvaraj H</strong>, a{" "}
                  {profile.role} with{" "}
                  <strong className="font-semibold text-[#141e30]">
                    2 years of experience
                  </strong>{" "}
                  building SaaS platforms, admin dashboards, customer &amp; reseller portals,
                  and CMS-driven business websites using React.js, Angular, Next.js, and
                  WordPress.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 rounded-full bg-[#141e30] px-6 py-3 text-sm font-medium text-[#faf8f4] transition-all hover:-translate-y-0.5 hover:bg-[#2a3b5c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b52e5]"
                  >
                    <span>See selected work</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href={profile.resumePath}
                    download={profile.resumeDownloadName}
                    className="inline-flex items-center gap-2 rounded-full border border-[#141e30] px-5 py-3 text-sm font-medium text-[#141e30] transition-all hover:-translate-y-0.5 hover:bg-[#141e30] hover:text-[#faf8f4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b52e5]"
                  >
                    Download resume
                  </a>
                  <a
                    href={profile.coverLetterPath}
                    download={profile.coverLetterDownloadName}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d8d2c6] bg-[#fffdf9] px-5 py-3 text-sm font-medium text-[#141e30] transition-all hover:-translate-y-0.5 hover:border-[#3b52e5] hover:text-[#3b52e5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b52e5]"
                  >
                    Cover letter ↓
                  </a>
                  <CopyEmailButton email={profile.email} />
                </div>

                {/* Quick Metric Strip */}
                <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-[#e5e0d5] pt-6 sm:grid-cols-4">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7a8294]">
                      Experience
                    </dt>
                    <dd className="mt-1 font-serif text-xl text-[#141e30]">2 Years</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7a8294]">
                      Core Stack
                    </dt>
                    <dd className="mt-1 font-serif text-xl text-[#141e30]">
                      React · Next
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7a8294]">
                      Projects
                    </dt>
                    <dd className="mt-1 font-serif text-xl text-[#141e30]">
                      5+ Shipped
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7a8294]">
                      Location
                    </dt>
                    <dd className="mt-1 font-serif text-xl text-[#141e30]">
                      Qatar
                    </dd>
                  </div>
                </dl>
              </div>

              <HeroShowcase />
            </div>
          </div>
        </section>

        {/* Selected Work Section */}
        <section
          id="work"
          className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#3b52e5]">
                01 / Selected Work
              </p>
              <h2 className="mt-2 font-serif text-[36px] leading-[1.08] tracking-[-0.025em] text-[#141e30] sm:text-[50px]">
                Product portals, CMS sites &amp;{" "}
                <span className="italic text-[#3b52e5]">frontend systems.</span>
              </h2>
            </div>
            <p className="max-w-[380px] text-sm leading-relaxed text-[#5a6478]">
              Five professional projects spanning enterprise e-invoicing portals, Next.js
              with Strapi headless CMS builds, and WordPress maintenance.
            </p>
          </div>

          <ProjectGallery />
        </section>

        {/* Work Experience Section */}
        <section id="experience" className="bg-[#141e30] py-16 text-[#faf8f4] sm:py-24">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#98a8ff]">
                  02 / Work Experience
                </p>
                <h2 className="mt-2 font-serif text-[36px] leading-[1.08] tracking-[-0.025em] text-white sm:text-[48px]">
                  Frontend delivery across{" "}
                  <span className="italic text-[#ff9f87]">real products.</span>
                </h2>

                <div className="mt-8 rounded-2xl border border-[#283652] bg-[#1a263c] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#ff9f87]">
                      {currentJob.company}
                    </span>
                    <span className="rounded-full bg-[#243350] px-3 py-1 font-mono text-[11px] text-[#cfd7eb]">
                      {currentJob.period}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl text-white">
                    {currentJob.role}
                  </h3>
                  <p className="mt-1 text-sm text-[#a6b1c8]">{currentJob.location}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {currentJob.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#2f4060] bg-[#141e30] px-2.5 py-1 font-mono text-[11px] text-[#dbe2f2]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {currentJob.highlights.map((bullet, idx) => (
                  <article
                    key={bullet}
                    className="group flex gap-4 rounded-2xl border border-[#26344e] bg-[#19243a]/90 p-5 transition-colors hover:border-[#4b62e8] sm:p-6"
                  >
                    <span className="mt-0.5 font-mono text-xs font-medium text-[#98a8ff]">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-[#dbe1ef] sm:text-[15.5px]">
                      {bullet}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section
          id="skills"
          className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#3b52e5]">
                03 / Technical Skills
              </p>
              <h2 className="mt-2 font-serif text-[36px] leading-[1.08] tracking-[-0.025em] text-[#141e30] sm:text-[48px]">
                Tools &amp; technologies I{" "}
                <span className="italic text-[#3b52e5]">ship with.</span>
              </h2>
            </div>
            <p className="max-w-[360px] text-sm leading-relaxed text-[#5a6478]">
              Combining modern frontend frameworks, headless CMS integration, and
              relational database fundamentals.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-[20px] border border-[#e3ddd1] bg-[#fffdf9] p-6 transition-all hover:-translate-y-0.5 hover:border-[#c9c1b2] hover:shadow-[0_14px_34px_-18px_rgba(20,30,48,0.14)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef1fd] text-[#3b52e5]">
                      <SkillIcon id={group.id} />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7a8294]">
                      {group.items.length} skills
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl text-[#141e30]">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5a6478]">
                    {group.description}
                  </p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-[#efeae0] pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#e3ddd1] bg-[#faf8f4] px-3 py-1 font-mono text-[11.5px] font-medium text-[#141e30]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Education, Certification & Additional Info Section */}
        <section
          id="background"
          className="border-t border-[#e5e0d5] bg-[#f3efe7]/70 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#3b52e5]">
                04 / Background &amp; Credentials
              </p>
              <h2 className="mt-2 font-serif text-[36px] leading-[1.08] tracking-[-0.025em] text-[#141e30] sm:text-[48px]">
                Education, certification &amp;{" "}
                <span className="italic text-[#e8684d]">availability.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {/* Education */}
              <article className="flex flex-col justify-between rounded-[22px] border border-[#e2dcd0] bg-[#fffdf9] p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#3b52e5]">
                      Education
                    </span>
                    <span className="rounded-full bg-[#eef1fd] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#3b52e5]">
                      {education.period}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl leading-snug text-[#141e30]">
                    {education.degree}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5a6478]">
                    {education.institution}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#efeae0] pt-4">
                  <span className="font-mono text-xs font-semibold text-[#141e30]">
                    {education.grade}
                  </span>
                </div>
              </article>

              {/* Certification */}
              <article className="flex flex-col justify-between rounded-[22px] border border-[#e2dcd0] bg-[#fffdf9] p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#e8684d]">
                      Certification
                    </span>
                    <span className="rounded-full bg-[#fde9e2] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#c94e35]">
                      Full Stack
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl leading-snug text-[#141e30]">
                    {certification.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5a6478]">
                    {certification.institution}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#efeae0] pt-4">
                  {certification.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#e5e0d5] bg-[#faf8f4] px-2.5 py-0.5 font-mono text-[11px] text-[#3f495d]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>

              {/* Additional Info / Availability */}
              <article className="flex flex-col justify-between rounded-[22px] border border-[#e2dcd0] bg-[#fffdf9] p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1b7a43]">
                      Location &amp; Status
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f6ec] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#1b7a43]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1b7a43]" />
                      Ready to join
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl leading-snug text-[#141e30]">
                    Based in {profile.location}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5a6478]">
                    {profile.secondarySummary}
                  </p>
                </div>

                <dl className="mt-6 space-y-2.5 border-t border-[#efeae0] pt-4 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="font-mono uppercase tracking-[0.1em] text-[#7a8294]">
                      Location
                    </dt>
                    <dd className="font-medium text-[#141e30]">{profile.location}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-mono uppercase tracking-[0.1em] text-[#7a8294]">
                      Nationality
                    </dt>
                    <dd className="font-medium text-[#141e30]">{profile.nationality}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-mono uppercase tracking-[0.1em] text-[#7a8294]">
                      Visa Status
                    </dt>
                    <dd className="font-medium text-[#141e30]">{profile.visaStatus}</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-mono uppercase tracking-[0.1em] text-[#7a8294]">
                      Phone
                    </dt>
                    <dd>
                      <a
                        href={profile.phoneHref}
                        className="font-mono font-medium text-[#3b52e5] hover:underline"
                      >
                        {profile.phone}
                      </a>
                    </dd>
                  </div>
                </dl>
              </article>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section id="contact" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="relative overflow-hidden rounded-[28px] bg-[#141e30] p-8 text-[#faf8f4] sm:p-12 lg:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#3b52e5]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#e8684d]/20 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#98a8ff]">
                  05 / Get In Touch
                </p>
                <h2 className="mt-3 font-serif text-[38px] leading-[1.06] tracking-[-0.03em] text-white sm:text-[54px]">
                  Have a frontend role or{" "}
                  <span className="italic text-[#ff9f87]">project in mind?</span>
                </h2>
                <p className="mt-4 max-w-[480px] text-sm leading-relaxed text-[#bcc5da] sm:text-base">
                  Available in Qatar on a Work Visa for Frontend Developer roles across
                  React.js, Angular, Next.js, Node.js, Strapi CMS, and WordPress.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {/* Mail ID above mobile number */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex flex-1 items-center justify-between gap-2 rounded-2xl bg-[#e8684d] px-5 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#f17b62] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <span className="truncate">Email {profile.email}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                  <CopyEmailButton email={profile.email} variant="dark" />
                </div>

                {/* Resume & Cover Letter above mobile number */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={profile.resumePath}
                    download={profile.resumeDownloadName}
                    className="flex items-center justify-between rounded-2xl border border-[#394762] bg-[#1e2a42] px-5 py-3.5 text-xs font-medium text-[#e5eaf5] transition-colors hover:border-white hover:text-white"
                  >
                    <span>Download resume</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href={profile.coverLetterPath}
                    download={profile.coverLetterDownloadName}
                    className="flex items-center justify-between rounded-2xl border border-[#394762] bg-[#1e2a42] px-5 py-3.5 text-xs font-medium text-[#e5eaf5] transition-colors hover:border-white hover:text-white"
                  >
                    <span>Cover letter</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </div>

                {/* Mobile number & LinkedIn */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={profile.phoneHref}
                    className="flex items-center justify-between rounded-2xl border border-[#2a3854] bg-[#1a263c]/90 px-5 py-4 transition-colors hover:border-[#6e82f3]"
                  >
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#8f9bb4]">
                        Phone / WhatsApp
                      </span>
                      <span className="mt-1 block font-mono text-sm font-medium text-white">
                        {profile.phone}
                      </span>
                    </div>
                    <span aria-hidden="true" className="text-[#98a8ff]">
                      ↗
                    </span>
                  </a>

                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl border border-[#2a3854] bg-[#1a263c]/90 px-5 py-4 transition-colors hover:border-[#6e82f3]"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#8f9bb4]">
                        LinkedIn
                      </span>
                      <span className="mt-1 block truncate text-[13px] font-medium text-white">
                        {profile.linkedinDisplay}
                      </span>
                    </div>
                    <span aria-hidden="true" className="shrink-0 text-[#98a8ff]">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e5e0d5]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 py-7 text-xs text-[#5a6478] sm:px-8 lg:px-12">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg text-[#141e30]">Yuvaraj H</span>
            <span aria-hidden="true">·</span>
            <span>Frontend Developer · {profile.location}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#3b52e5]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-[#3b52e5]"
            >
              Email
            </a>
            <a
              href="#home"
              className="font-medium text-[#141e30] transition-colors hover:text-[#3b52e5]"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
