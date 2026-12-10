import type { ProjectAccent } from "../project-data";

interface ProjectArtworkProps {
  slug: string;
  number: string;
  accent: ProjectAccent;
}

const bgMap: Record<ProjectAccent, string> = {
  indigo: "bg-gradient-to-br from-[#e7ebff] via-[#eef1ff] to-[#dde4ff]",
  coral: "bg-gradient-to-br from-[#fde9e2] via-[#fdf0ea] to-[#f8dcd1]",
  sage: "bg-gradient-to-br from-[#e5efe0] via-[#edf4ea] to-[#d9e7d3]",
  teal: "bg-gradient-to-br from-[#dfeff2] via-[#e9f4f6] to-[#d2e8ec]",
  amber: "bg-gradient-to-br from-[#f8eddb] via-[#faf2e5] to-[#f1e1c4]",
};

export function ProjectArtwork({ slug, number, accent }: ProjectArtworkProps) {
  return (
    <div
      className={`relative h-[240px] w-full overflow-hidden border-b border-[#e5e0d5]/80 p-5 sm:h-[260px] ${bgMap[accent]}`}
    >
      <span className="absolute left-5 top-4 z-10 font-mono text-[11px] font-medium tracking-[0.14em] text-[#5a6478]">
        {number}
      </span>

      {slug === "veutel-e-invoicing-portal" && (
        <div className="mx-auto mt-4 flex h-[195px] max-w-[460px] flex-col overflow-hidden rounded-xl border border-[#cfd6f5] bg-[#fffdf9] shadow-[0_18px_36px_-18px_rgba(20,30,48,0.22)] transition-transform duration-300 group-hover:-translate-y-1.5">
          <div className="flex items-center justify-between border-b border-[#eceef7] bg-[#f6f7fc] px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#cbd3ef]" />
              <span className="h-2 w-2 rounded-full bg-[#cbd3ef]" />
              <span className="h-2 w-2 rounded-full bg-[#cbd3ef]" />
              <span className="ml-2 font-mono text-[10px] text-[#5a6478]">
                veutel · portal
              </span>
            </div>
            <div className="flex gap-1">
              <span className="rounded bg-[#e8ecff] px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#3b52e5]">
                UBL XML
              </span>
              <span className="rounded bg-[#e6f6ec] px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#1b7a43]">
                Validated
              </span>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-[96px_1fr]">
            <div className="border-r border-[#eceef7] bg-[#fafbfe] p-3">
              <div className="mb-2.5 h-2 w-14 rounded-full bg-[#3b52e5]/75" />
              <div className="space-y-2">
                <div className="h-1.5 w-16 rounded-full bg-[#dde1f0]" />
                <div className="h-1.5 w-12 rounded-full bg-[#e8ebf5]" />
                <div className="h-1.5 w-14 rounded-full bg-[#e8ebf5]" />
                <div className="h-1.5 w-10 rounded-full bg-[#e8ebf5]" />
              </div>
              <div className="mt-5 rounded-md bg-[#eef1fd] px-2 py-1 font-mono text-[8px] text-[#3b52e5]">
                3 Portals
              </div>
            </div>

            <div className="p-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="rounded-md border border-[#e3e7f3] bg-[#fafbfe] px-2.5 py-1 font-mono text-[9px] text-[#6d7689]">
                  Search invoices · status · date
                </div>
                <span className="rounded-md bg-[#141e30] px-2 py-1 font-mono text-[9px] text-white">
                  + Self-Bill
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="rounded-lg border border-[#ebeef7] bg-[#f8f9fd] p-2">
                  <span className="block font-mono text-[8px] text-[#7a8294]">
                    Customer
                  </span>
                  <span className="mt-1 block font-serif text-sm text-[#141e30]">
                    Invoices
                  </span>
                </div>
                <div className="rounded-lg border border-[#ebeef7] bg-[#f8f9fd] p-2">
                  <span className="block font-mono text-[8px] text-[#7a8294]">
                    Reseller
                  </span>
                  <span className="mt-1 block font-serif text-sm text-[#141e30]">
                    Approvals
                  </span>
                </div>
                <div className="rounded-lg border border-[#ebeef7] bg-[#f8f9fd] p-2">
                  <span className="block font-mono text-[8px] text-[#7a8294]">
                    Superadmin
                  </span>
                  <span className="mt-1 block font-serif text-sm text-[#3b52e5]">
                    Reports
                  </span>
                </div>
              </div>

              <div className="mt-2.5 space-y-1.5">
                <div className="flex items-center justify-between rounded bg-[#f4f6fc] px-2 py-1">
                  <span className="h-1.5 w-24 rounded-full bg-[#c5cdf0]" />
                  <span className="font-mono text-[8px] text-[#1b7a43]">200 OK</span>
                </div>
                <div className="flex items-center justify-between rounded bg-[#f9fafd] px-2 py-1">
                  <span className="h-1.5 w-20 rounded-full bg-[#dde2f4]" />
                  <span className="font-mono text-[8px] text-[#3b52e5]">PEPPOL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {slug === "business-integra" && (
        <div className="mx-auto mt-5 flex h-[180px] max-w-[360px] flex-col justify-between rounded-xl border border-[#efc7b8] bg-[#fffdf9] p-4 shadow-[0_18px_36px_-18px_rgba(120,55,35,0.2)] transition-transform duration-300 group-hover:-translate-y-1.5">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#fde9e2] px-2.5 py-1 font-mono text-[10px] font-medium text-[#c94e35]">
              Strapi CMS → REST API
            </span>
            <span className="font-mono text-[10px] text-[#7a8294]">Next.js</span>
          </div>

          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5">
            <div className="rounded-lg border border-[#f2dfd7] bg-[#fff8f5] p-2.5">
              <span className="block font-mono text-[8px] uppercase text-[#c94e35]">
                Schema
              </span>
              <div className="mt-2 space-y-1.5">
                <div className="h-1.5 w-14 rounded-full bg-[#f0b4a2]" />
                <div className="h-1.5 w-10 rounded-full bg-[#f5d5cb]" />
                <div className="h-1.5 w-12 rounded-full bg-[#f5d5cb]" />
              </div>
            </div>
            <span className="font-mono text-sm text-[#e8684d]">→</span>
            <div className="rounded-lg border border-[#e5e0d5] bg-[#faf8f4] p-2.5">
              <span className="block font-mono text-[8px] uppercase text-[#141e30]">
                Page UI
              </span>
              <div className="mt-2 space-y-1.5">
                <div className="h-2.5 w-full rounded bg-[#141e30]/85" />
                <div className="h-1.5 w-4/5 rounded-full bg-[#c9c3b8]" />
                <div className="h-1.5 w-3/5 rounded-full bg-[#dcd6cb]" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#f3ebe5] pt-2.5 font-mono text-[9px] text-[#6d7689]">
            <span>GET /api/pages?populate=*</span>
            <span className="text-[#1b7a43]">Dynamic</span>
          </div>
        </div>
      )}

      {slug === "moderniza" && (
        <div className="mx-auto mt-5 flex h-[180px] max-w-[360px] flex-col justify-between rounded-xl border border-[#c7d9bf] bg-[#fffdf9] p-4 shadow-[0_18px_36px_-18px_rgba(40,75,45,0.2)] transition-transform duration-300 group-hover:-translate-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-serif text-lg italic text-[#141e30]">
              Moderniza
            </span>
            <span className="rounded-full bg-[#e4eed9] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#2f5f2e]">
              SEO Enhanced
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-[#f3f7ef] p-3">
              <div className="h-2 w-12 rounded-full bg-[#6d985d]" />
              <div className="mt-2 h-4 w-24 rounded bg-[#141e30]" />
              <div className="mt-2 h-1.5 w-20 rounded-full bg-[#c8d8bf]" />
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-[#e3ecdd] p-3">
              <span className="font-mono text-[8px] uppercase text-[#5a6478]">
                Landing Blocks
              </span>
              <div className="flex items-end gap-1.5">
                <div className="h-6 w-5 rounded bg-[#d9e7d3]" />
                <div className="h-9 w-5 rounded bg-[#b4cfab]" />
                <div className="h-12 w-5 rounded bg-[#4f7f47]" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[9px] text-[#5a6478]">
            <span>Next.js · Strapi CMS</span>
            <span>Semantic + Meta</span>
          </div>
        </div>
      )}

      {slug === "cableweave" && (
        <div className="relative mx-auto mt-5 flex h-[180px] max-w-[360px] items-center justify-between overflow-hidden rounded-xl border border-[#bedbe0] bg-[#fffdf9] p-5 shadow-[0_18px_36px_-18px_rgba(25,75,85,0.2)] transition-transform duration-300 group-hover:-translate-y-1.5">
          {/* Concentric woven motif */}
          <svg
            aria-hidden="true"
            viewBox="0 0 180 180"
            className="pointer-events-none absolute -right-10 -top-6 h-48 w-48 text-[#8abcc4]/55 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105"
            fill="none"
          >
            <circle cx="90" cy="90" r="32" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="90" cy="90" r="50" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="90" cy="90" r="68" stroke="currentColor" strokeWidth="1.2" />
            <ellipse
              cx="90"
              cy="90"
              rx="82"
              ry="42"
              transform="rotate(-24 90 90)"
              stroke="#3b52e5"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative z-10 flex h-full flex-col justify-between">
            <span className="w-fit rounded-full bg-[#dfeff2] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#1e606b]">
              Next.js · Strapi CMS
            </span>
            <div>
              <p className="font-serif text-2xl leading-tight text-[#141e30]">
                Fast &amp;
                <br />
                Cross-Browser
              </p>
            </div>
            <span className="font-mono text-[9px] text-[#5a6478]">
              Responsive Business Pages
            </span>
          </div>
        </div>
      )}

      {slug === "wordpress-business-websites" && (
        <div className="mx-auto mt-5 flex h-[180px] max-w-[360px] flex-col justify-between rounded-xl border border-[#e7d3b0] bg-[#fffdf9] p-4 shadow-[0_18px_36px_-18px_rgba(95,70,30,0.2)] transition-transform duration-300 group-hover:-translate-y-1.5">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#f7ebd7] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#8a5b16]">
              WordPress · PHP
            </span>
            <span className="font-mono text-[10px] text-[#7a8294]">
              MySQL · cPanel
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-[#efe2cb] bg-[#fdf8ef] p-2.5">
              <span className="block font-mono text-[8px] uppercase text-[#8a5b16]">
                Frontend UI
              </span>
              <p className="mt-1 font-serif text-sm text-[#141e30]">
                Themes &amp; Plugins
              </p>
            </div>
            <div className="rounded-lg border border-[#efe2cb] bg-[#fdf8ef] p-2.5">
              <span className="block font-mono text-[8px] uppercase text-[#8a5b16]">
                Operations
              </span>
              <p className="mt-1 font-serif text-sm text-[#141e30]">
                Deploy &amp; Recovery
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["Elementor", "HTML5", "CSS3", "JavaScript", "phpMyAdmin"].map(
              (chip) => (
                <span
                  key={chip}
                  className="rounded border border-[#ebe2d2] bg-[#faf8f4] px-1.5 py-0.5 font-mono text-[9px] text-[#5a6478]"
                >
                  {chip}
                </span>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
