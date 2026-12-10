export type ProjectAccent = "indigo" | "coral" | "sage" | "amber" | "teal";

export type ProjectCategory = "all" | "saas" | "nextjs" | "wordpress";

export interface ProjectItem {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  type: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  featured?: boolean;
  briefMode?: boolean;
  description: string;
  summary: string;
  overview: string;
  challenge: string;
  approach: string;
  outcome: string;
  role: string;
  stack: string[];
  tags: string[];
  accent: ProjectAccent;
  highlights: string[];
  deliverables: { name: string; detail: string }[];
  architectureSteps: { title: string; detail: string }[];
  toolsetRows: [string, string][];
  lessons: string[];
}

export const profile = {
  name: "Yuvaraj H",
  role: "Frontend Developer",
  tagline: "Frontend Developer crafting clear, responsive web products.",
  experienceYears: "2 Years",
  summary:
    "Frontend Developer with 2 years of experience developing responsive web applications using React.js, Angular, Next.js and WordPress. Experienced in building user interfaces for SaaS platforms, admin dashboards, customer and reseller portals, and business websites.",
  secondarySummary:
    "Skilled in reusable UI development, REST API integration, CMS-based websites, troubleshooting and ongoing application maintenance.",
  email: "Yuvaraj.hari1803@gmail.com",
  phone: "+974 7071 4148",
  phoneHref: "tel:+97470714148",
  location: "Qatar",
  nationality: "Indian",
  visaStatus: "Work Visa",
  linkedinUrl: "https://www.linkedin.com/in/yuvarajh18",
  linkedinDisplay: "linkedin.com/in/yuvarajh18",
  resumePath: "/resume.pdf",
  resumeDownloadName: "Yuvaraj's Resume.pdf",
  coverLetterPath: "/cover-letter.pdf",
  coverLetterDownloadName: "Yuvaraj's Cover Letter.pdf",
} as const;

export const experience = [
  {
    company: "XMEDIA SOLUTIONS",
    role: "Frontend Developer",
    period: "Nov 29, 2024 – October 2026",
    location: "SaaS, Portals & Web Platforms",
    stack: [
      "React.js",
      "Angular",
      "Next.js",
      "WordPress",
      "Tailwind CSS",
      "Strapi CMS",
      "REST APIs",
      "Git",
    ],
    highlights: [
      "Developed and maintained web applications using React.js, Angular, Next.js, WordPress, Tailwind CSS and Strapi CMS.",
      "Built responsive user interfaces for SaaS platforms, admin dashboards, customer portals, reseller portals and business websites.",
      "Created reusable UI components and integrated frontend applications with REST APIs and Strapi CMS.",
      "Enhanced existing applications by implementing features, resolving UI issues and supporting performance improvements.",
      "Collaborated with cross-functional teams using Git and supported testing, deployment and post-release maintenance.",
    ],
  },
] as const;

export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Component architecture, responsive layouts & design systems",
    items: ["React.js", "Angular", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "languages",
    title: "Programming Languages",
    description: "Application logic, scripting & object-oriented fundamentals",
    items: ["JavaScript", "Java", "Python"],
  },
  {
    id: "cms",
    title: "CMS Platforms",
    description: "Headless content modeling & customized business websites",
    items: ["WordPress", "Strapi"],
  },
  {
    id: "database",
    title: "Databases",
    description: "Relational schemas, queries & site data administration",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    id: "integration",
    title: "Backend & API Integration",
    description: "Server-side JS runtime, REST APIs & dynamic CMS binding",
    items: ["Node.js", "REST API integration"],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    description: "Version control, local environments & debugging workflows",
    items: ["Git", "Visual Studio Code", "Eclipse"],
  },
] as const;

export const education = {
  institution: "Vel Tech Multi Tech Dr. Rangarajan Dr. Sakunthala Engineering College",
  degree: "B.Tech – Artificial Intelligence & Data Science",
  period: "2020 – 2024",
  grade: "CGPA: 7.78",
} as const;

export const certification = {
  title: "Full Stack Web Development",
  institution: "Accord Info Matrix Institution",
  technologies: ["Java", "JDBC", "MySQL", "HTML5", "CSS3", "JavaScript", "Angular"],
} as const;

export const projects: ProjectItem[] = [
  {
    slug: "veutel-e-invoicing-portal",
    number: "01",
    name: "Veutel E-Invoicing Portal",
    shortName: "Veutel",
    type: "SaaS Platform · Multi-Portal Web App",
    category: "saas",
    categoryLabel: "React & Angular",
    featured: true,
    description:
      "Developed frontend modules for invoice management and self-billing; implemented invoice search and filtering, REST API integration, UBL XML handling, and invoice validation across customer, reseller, and superadmin portals.",
    summary:
      "Frontend modules for invoice management, self-billing, search/filtering, and UBL XML validation across role-based portals.",
    overview:
      "At Xmedia Solutions, I worked as a Frontend Developer on the Veutel E-Invoicing Portal, a multi-portal web application built with React.js, Angular, and REST APIs for electronic invoice workflows. The product brings invoice creation and management together with self-billing, approval, validation, reporting, search, and business-party management across separate customer, reseller, and superadmin portals.",
    challenge:
      "Electronic invoicing spans interconnected workflows: entering invoice and party details, searching and filtering dense invoice records, reviewing approvals, and surfacing clear validation feedback. Each portal audience—customer, reseller, and superadmin—needed role-appropriate interfaces built with consistent, reusable UI components.",
    approach:
      "I developed frontend modules for invoice management and self-billing, implemented invoice search and filtering, and connected reusable UI components to REST APIs. I resolved UI defects, refined responsive layouts, debugged frontend behavior, and worked with UBL XML data and PEPPOL-related invoice validation flows so users receive actionable feedback inside the interface.",
    outcome:
      "Contributed across eight core product modules, supporting responsive workflows for customer, reseller, and superadmin portals with reliable REST API communication and UBL XML validation feedback. The conceptual diagram in the architecture section above illustrates a general PEPPOL exchange and is not a verified internal Veutel deployment architecture.",
    role: "Frontend Developer · Xmedia Solutions",
    stack: ["React.js", "Angular", "REST APIs"],
    tags: ["React.js", "Angular", "REST APIs", "UBL XML", "PEPPOL"],
    accent: "indigo",
    highlights: [
      "Invoice management & self-billing modules",
      "Multi-criteria invoice search & filtering",
      "UBL XML & validation feedback UI",
      "Customer, Reseller & Superadmin portals",
    ],
    deliverables: [
      { name: "Invoice Management", detail: "Invoice records, details, statuses, and related operations." },
      { name: "Self Billing", detail: "Self-billing workflows with supplier, buyer, and invoice details." },
      { name: "Dashboard and Reports", detail: "Invoice statistics, status summaries, and business reporting." },
      { name: "Invoice Search and Filtering", detail: "Search and filtering by criteria such as status or date." },
      { name: "Invoice Approval", detail: "Invoices awaiting approval and their approval workflow statuses." },
      { name: "Invoice Creation", detail: "Forms for capturing invoice and party details and submitting via APIs." },
      { name: "Invoice Validation", detail: "UBL XML invoice validation with clear errors and feedback in the UI." },
      { name: "Customer / Supplier Management", detail: "Business-party details used across customer, supplier, and invoice flows." },
    ],
    architectureSteps: [
      { title: "User interface", detail: "Invoice forms · Dashboard · Reports · Search" },
      { title: "Frontend modules", detail: "React.js & Angular components · Validation UI" },
      { title: "Backend application", detail: "REST API communication · Invoice processing · Data" },
      { title: "PEPPOL-related processing", detail: "UBL XML · Invoice validation · Document exchange" },
    ],
    toolsetRows: [
      ["Frontend frameworks", "React.js · Angular · Reusable UI components"],
      ["API integration", "REST API integration · Request/response state handling"],
      ["E-Invoicing standards", "UBL XML · PEPPOL validation workflows"],
      ["Portal workspaces", "Customer portal · Reseller portal · Superadmin portal"],
      ["Quality & workflow", "Responsive UI debugging · Cross-module consistency · Git"],
    ],
    lessons: [
      "Prioritize the next useful action in dense workflows",
      "Make search, filtering, and status badges easy to scan",
      "Keep repeated UI patterns consistent across portals",
    ],
  },
  {
    slug: "business-integra",
    number: "02",
    name: "Business Integra",
    shortName: "Business Integra",
    type: "Corporate Platform · Headless CMS",
    category: "nextjs",
    categoryLabel: "Next.js + Strapi",
    briefMode: true,
    description:
      "Developed responsive website pages in Next.js and integrated dynamic content from Strapi CMS through REST APIs for flexible, editor-friendly publishing.",
    summary:
      "Responsive Next.js website pages powered by dynamic Strapi CMS content via REST APIs.",
    overview:
      "Business Integra is a corporate web application built with Next.js and Strapi CMS. My focus was developing responsive website pages and connecting structured content from Strapi CMS into modular frontend components through REST APIs.",
    challenge:
      "Content teams needed the flexibility to update service pages, copy, and structured sections without code deployments, while ensuring the Next.js frontend rendered every dynamic payload cleanly across desktop, tablet, and mobile viewports.",
    approach:
      "I built reusable, responsive Next.js page sections and integrated REST API endpoints exposed by Strapi CMS. I mapped CMS schemas cleanly to UI components, handled optional content states gracefully, and ensured consistent spacing, typography, and layout responsiveness across pages.",
    outcome:
      "Delivered a clean, responsive corporate site architecture where content updates in Strapi reflect seamlessly in the Next.js frontend without sacrificing layout consistency or page speed.",
    role: "Frontend Developer · Next.js & Strapi CMS",
    stack: ["Next.js", "Strapi CMS", "REST APIs"],
    tags: ["Next.js", "Strapi CMS", "REST APIs", "Responsive UI"],
    accent: "coral",
    highlights: [
      "Responsive Next.js page architecture",
      "Dynamic Strapi CMS REST API binding",
      "Modular content-driven UI sections",
    ],
    deliverables: [
      { name: "Responsive Page Architecture", detail: "Built clean, adaptable Next.js pages tailored for desktop, tablet, and mobile screens." },
      { name: "Strapi CMS Content Integration", detail: "Connected dynamic pages and structured copy directly to Strapi CMS collections." },
      { name: "REST API Data Binding", detail: "Fetched and mapped Strapi REST API payloads into predictable frontend component props." },
      { name: "Modular Section Components", detail: "Created reusable hero, service, and editorial blocks that adapt to varying CMS content lengths." },
      { name: "UI Polish & Consistency", detail: "Maintained typographic hierarchy, spacing, and visual alignment across dynamic sections." },
      { name: "Cross-Device Testing", detail: "Verified layout responsiveness and API state rendering across screen sizes." },
    ],
    architectureSteps: [
      { title: "Content Editors", detail: "Manage page copy, media & service entries in Strapi" },
      { title: "Strapi CMS", detail: "Headless content models & structured schema storage" },
      { title: "REST API Layer", detail: "Populated JSON endpoints serving dynamic page sections" },
      { title: "Next.js Frontend", detail: "Responsive UI components rendering live CMS content" },
    ],
    toolsetRows: [
      ["Frontend framework", "Next.js · React.js · Component-driven page layouts"],
      ["Headless CMS", "Strapi CMS · Dynamic content types & media"],
      ["Data integration", "REST APIs · Structured JSON response mapping"],
      ["Styling & layout", "Responsive CSS · Mobile-first breakpoints · UI consistency"],
      ["Collaboration", "Git version control · Testing & post-release updates"],
    ],
    lessons: [
      "Design components to tolerate real-world CMS content lengths",
      "Keep API data mapping predictable and strongly typed",
      "Maintain visual hierarchy across every breakpoint",
    ],
  },
  {
    slug: "moderniza",
    number: "03",
    name: "Moderniza",
    shortName: "Moderniza",
    type: "Marketing & Landing Experience · SEO",
    category: "nextjs",
    categoryLabel: "Next.js + Strapi",
    briefMode: true,
    description:
      "Built responsive landing pages and modular website components in Next.js, connected Strapi CMS content, and implemented SEO enhancements.",
    summary:
      "Responsive Next.js landing pages, Strapi CMS integration, and technical SEO enhancements.",
    overview:
      "Moderniza is a modern web presence built on Next.js and Strapi CMS. I built responsive landing pages and reusable website components, connected dynamic CMS content, and implemented SEO enhancements to strengthen discoverability and page clarity.",
    challenge:
      "Landing pages needed an expressive visual rhythm that adapted gracefully across devices while meeting technical SEO standards—clean semantic headings, structured metadata, and fast content delivery from a headless CMS.",
    approach:
      "I built modular Next.js landing page components connected to Strapi CMS content types, ensuring editors could manage copy and media while preserving design fidelity. Alongside responsive layout refinement, I implemented SEO enhancements across page structure, semantic markup, and metadata.",
    outcome:
      "Shipped a cohesive, CMS-backed landing experience with clean component reuse, responsive polish across viewports, and stronger search engine readiness.",
    role: "Frontend Developer · Next.js & Strapi CMS",
    stack: ["Next.js", "Strapi CMS"],
    tags: ["Next.js", "Strapi CMS", "SEO", "Landing Pages"],
    accent: "sage",
    highlights: [
      "Responsive landing pages & reusable components",
      "Connected Strapi CMS content models",
      "Technical SEO & semantic structure improvements",
    ],
    deliverables: [
      { name: "Responsive Landing Pages", detail: "Built responsive landing pages in Next.js designed for clear product storytelling." },
      { name: "Reusable Website Components", detail: "Developed modular UI cards, feature sections, and navigation blocks for rapid assembly." },
      { name: "Strapi CMS Connection", detail: "Connected frontend landing sections to Strapi CMS content models for easy updates." },
      { name: "Technical SEO Enhancements", detail: "Implemented semantic HTML headings, clean metadata, and crawlable page structure." },
      { name: "Layout & Spacing Craft", detail: "Refined visual hierarchy, contrast, and typography across desktop and mobile viewports." },
      { name: "CMS-Safe Edge Handling", detail: "Handled optional CMS fields and varied text lengths cleanly without breaking layouts." },
    ],
    architectureSteps: [
      { title: "Strapi Content", detail: "Landing page sections, headings & campaign copy" },
      { title: "CMS Integration", detail: "Connected Strapi content models to frontend views" },
      { title: "Next.js Components", detail: "Modular, responsive blocks with semantic markup" },
      { title: "SEO & Delivery", detail: "Structured metadata & search-ready presentation" },
    ],
    toolsetRows: [
      ["Frontend framework", "Next.js · Reusable landing page components"],
      ["Headless CMS", "Strapi CMS · Content model integration"],
      ["SEO enhancements", "Semantic HTML5 · Structured headings · Page metadata"],
      ["Responsive design", "Fluid typography · Mobile & desktop layout polish"],
      ["Workflow", "Git · Component iteration & QA checks"],
    ],
    lessons: [
      "Pair visual impact with clean semantic HTML for SEO",
      "Build modular landing blocks that scale with new campaigns",
      "Verify responsive spacing across mobile and desktop early",
    ],
  },
  {
    slug: "cableweave",
    number: "04",
    name: "CableWeave",
    shortName: "CableWeave",
    type: "Business Website · Headless CMS",
    category: "nextjs",
    categoryLabel: "Next.js + Strapi",
    briefMode: true,
    description:
      "Developed responsive business website pages in Next.js connected with Strapi CMS, supporting performance tuning and cross-browser compatibility improvements.",
    summary:
      "Responsive Next.js + Strapi CMS business website focused on performance and cross-browser reliability.",
    overview:
      "CableWeave is a business website built with Next.js and Strapi CMS. I developed responsive website pages, connected structured CMS content, and supported performance optimization and cross-browser visual consistency.",
    challenge:
      "Business websites must load swiftly and render predictably across different browsers and screen sizes while pulling dynamic content cleanly from a headless CMS.",
    approach:
      "Using Next.js and Strapi CMS, I structured clean, reusable page components with responsive layouts. I audited and resolved cross-browser rendering discrepancies across major engines and supported performance improvements to keep interactions crisp.",
    outcome:
      "Delivered responsive business website pages backed by Strapi CMS with dependable cross-browser behavior and improved frontend performance.",
    role: "Frontend Developer · Next.js & Strapi CMS",
    stack: ["Next.js", "Strapi CMS"],
    tags: ["Next.js", "Strapi CMS", "Performance", "Cross-browser UI"],
    accent: "teal",
    highlights: [
      "Responsive Next.js + Strapi CMS pages",
      "Frontend performance improvements",
      "Cross-browser layout & compatibility fixes",
    ],
    deliverables: [
      { name: "Responsive Business Pages", detail: "Developed responsive business website pages using Next.js and Strapi CMS." },
      { name: "Strapi CMS Integration", detail: "Connected business copy and structured page content from Strapi CMS." },
      { name: "Performance Improvements", detail: "Supported frontend optimization to keep interactions snappy and layouts lightweight." },
      { name: "Cross-Browser Compatibility", detail: "Audited and fixed CSS and layout quirks across Chromium, Firefox, and Safari engines." },
      { name: "Reusable UI Blocks", detail: "Created consistent sections, cards, and navigation elements across the business site." },
      { name: "Responsive QA & Polish", detail: "Refined mobile breakpoints, spacing, and visual alignment across viewport widths." },
    ],
    architectureSteps: [
      { title: "Strapi CMS", detail: "Structured business content & media entries" },
      { title: "Next.js Pages", detail: "Modular page components & clean UI hierarchy" },
      { title: "Performance Tuning", detail: "Lean rendering & smooth visual delivery" },
      { title: "Cross-Browser QA", detail: "Consistent appearance across desktop & mobile browsers" },
    ],
    toolsetRows: [
      ["Core frontend", "Next.js · React.js · HTML5 · CSS3"],
      ["Headless CMS", "Strapi CMS · Dynamic business content"],
      ["Performance", "Lean component rendering · Asset & layout optimization"],
      ["Browser support", "Cross-browser CSS & layout compatibility fixes"],
      ["Workflow", "Git · Incremental UI refinements & testing"],
    ],
    lessons: [
      "Test layouts early across Chromium, WebKit, and Firefox",
      "Keep Next.js pages lean and structured around real CMS payloads",
      "Protect readability and spacing on narrow viewports",
    ],
  },
  {
    slug: "wordpress-business-websites",
    number: "05",
    name: "WordPress Business Websites",
    shortName: "WordPress",
    type: "CMS Development · Hosting & Maintenance",
    category: "wordpress",
    categoryLabel: "WordPress / PHP",
    description:
      "Customized WordPress themes, pages, and plugins using PHP, HTML5, CSS3, and JavaScript; resolved UI issues and supported deployment, database tuning, and maintenance.",
    summary:
      "Custom themes, plugins, UI fixes, cPanel/MySQL troubleshooting, and site deployment.",
    overview:
      "Across multiple client business websites, I handled WordPress development, theme and plugin customization, UI troubleshooting, deployment, and ongoing maintenance. Work spanned Elementor, Astra, and GenerateBlocks page building through to PHP/CSS/JS fixes, cPanel hosting, MySQL database maintenance, and site migrations.",
    challenge:
      "Production business websites presented real-world operational challenges: plugin conflicts, broken Elementor widgets, PHP and JavaScript errors, responsive bugs, hosting permission problems, slow MySQL queries, and security cleanup requirements.",
    approach:
      "I customized themes, pages, and plugins using WordPress, PHP, HTML5, CSS3, JavaScript, Elementor, Astra, and GenerateBlocks. Using cPanel File Manager, phpMyAdmin, and XAMPP, I handled backups, .htaccess troubleshooting, URL updates, database optimization, malware cleanup, and migration work—including moving WordPress content toward headless Next.js + Strapi setups.",
    outcome:
      "Built end-to-end reliability across the WordPress lifecycle: responsive UI refinements, resolved plugin and server conflicts, cleaner databases, and dependable deployment and post-release maintenance.",
    role: "Frontend & WordPress Developer",
    stack: ["WordPress", "PHP", "HTML5", "CSS3", "JavaScript"],
    tags: ["WordPress", "PHP", "HTML5", "CSS3", "JavaScript", "MySQL"],
    accent: "amber",
    highlights: [
      "Custom themes, pages & plugin configuration",
      "Responsive UI debugging & PHP/JS fixes",
      "cPanel, phpMyAdmin, backups & security cleanup",
    ],
    deliverables: [
      { name: "Development and customization", detail: "Built and customized WordPress pages with Elementor, Astra, and GenerateBlocks; applied PHP, CSS3, and JavaScript updates; fixed responsive layouts." },
      { name: "Plugin management", detail: "Installed, configured, and updated plugins including WP-Optimize, Post Views Counter, and WP-UserOnline; investigated conflicts and broken widgets." },
      { name: "Hosting and recovery", detail: "Managed cPanel and File Manager tasks, uploads, backups, restoration, .htaccess troubleshooting, directories, and file permissions." },
      { name: "Security checks", detail: "Investigated suspicious files, cleaned confirmed malware-infected files and unauthorized code, and restored affected site functionality." },
      { name: "Database and performance", detail: "Used MySQL and phpMyAdmin for imports, exports, and URL updates; investigated connection, access privilege, table, and slow SQL query issues." },
      { name: "Next.js and Strapi CMS", detail: "Worked on moving WordPress content into Next.js applications and connecting the site experience with Strapi as a headless CMS backend." },
      { name: "Local development and migration", detail: "Configured WordPress locally with XAMPP, troubleshot website migrations, and used Git and GitLab for version control." },
    ],
    architectureSteps: [
      { title: "WordPress UI & Themes", detail: "Elementor · Astra · GenerateBlocks · PHP · CSS3" },
      { title: "Hosting & File Layer", detail: "cPanel · File Manager · .htaccess · Permissions" },
      { title: "Database & Performance", detail: "MySQL · phpMyAdmin · WP-Optimize · Query tuning" },
      { title: "Headless Migration", detail: "WordPress content moved to Strapi CMS + Next.js" },
    ],
    toolsetRows: [
      ["CMS & core web", "WordPress · PHP · HTML5 · CSS3 · JavaScript"],
      ["Page builders & theme", "Elementor · GenerateBlocks · Astra"],
      ["Headless CMS & frontend", "Strapi · Next.js"],
      ["Plugins", "WP-Optimize · Post Views Counter · WP-UserOnline"],
      ["Database", "MySQL · phpMyAdmin"],
      ["Hosting & local", "cPanel · File Manager · XAMPP"],
      ["Security & source control", "Malware cleanup · File permissions · Git · GitLab"],
      ["Troubleshooting", "Plugin conflicts · PHP errors · SQL errors · Frontend debugging"],
    ],
    lessons: [
      "Diagnose root causes in logs and DB before patching",
      "Treat mobile layouts and plugin compatibility as first-class",
      "Document deployment and backup steps consistently",
    ],
  },
];

export const veutelModules = [
  { name: "Invoice Management", detail: "Invoice records, details, statuses, and related operations." },
  { name: "Self Billing", detail: "Self-billing workflows with supplier, buyer, and invoice details." },
  { name: "Dashboard and Reports", detail: "Invoice statistics, status summaries, and business reporting." },
  { name: "Invoice Search and Filtering", detail: "Search and filtering by criteria such as status or date." },
  { name: "Invoice Approval", detail: "Invoices awaiting approval and their approval workflow statuses." },
  { name: "Invoice Creation", detail: "Forms for capturing invoice and party details and submitting via APIs." },
  { name: "Invoice Validation", detail: "UBL XML invoice validation with clear errors and feedback in the UI." },
  { name: "Customer / Supplier Management", detail: "Business-party details used across customer, supplier, and invoice flows." },
] as const;

export const wordpressWorkstreams = [
  {
    name: "Development and customization",
    detail:
      "Built and customized WordPress pages with Elementor, Astra, and GenerateBlocks; applied PHP, CSS3, and JavaScript updates; fixed responsive layouts.",
  },
  {
    name: "Plugin management",
    detail:
      "Installed, configured, and updated plugins including WP-Optimize, Post Views Counter, and WP-UserOnline; investigated conflicts and broken widgets.",
  },
  {
    name: "Hosting and recovery",
    detail:
      "Managed cPanel and File Manager tasks, uploads, backups, restoration, .htaccess troubleshooting, directories, and file permissions.",
  },
  {
    name: "Security checks",
    detail:
      "Investigated suspicious files, cleaned confirmed malware-infected files and unauthorized code, and restored affected site functionality.",
  },
  {
    name: "Database and performance",
    detail:
      "Used MySQL and phpMyAdmin for imports, exports, and URL updates; investigated connection, access privilege, table, and slow SQL query issues.",
  },
  {
    name: "Next.js and Strapi CMS",
    detail:
      "Worked on moving WordPress content into Next.js applications and connecting the site experience with Strapi as a headless CMS backend.",
  },
  {
    name: "Local development and migration",
    detail:
      "Configured WordPress locally with XAMPP, troubleshot website migrations, and used Git and GitLab for version control.",
  },
] as const;

export const wordpressTools = [
  ["CMS & core web", "WordPress · PHP · HTML5 · CSS3 · JavaScript"],
  ["Page builders & theme", "Elementor · GenerateBlocks · Astra"],
  ["Headless CMS & frontend", "Strapi · Next.js"],
  ["Plugins", "WP-Optimize · Post Views Counter · WP-UserOnline"],
  ["Database", "MySQL · phpMyAdmin"],
  ["Hosting & local", "cPanel · File Manager · XAMPP"],
  ["Security & source control", "Malware cleanup · File permissions · Git · GitLab"],
  ["Troubleshooting", "Plugin conflicts · PHP errors · SQL errors · Frontend debugging"],
] as const;


export interface MaintainedSiteGroup {
  id: string;
  stackLabel: string;
  scopeNote: string;
  sites: {
    name: string;
    role: string;
    highlight?: string;
  }[];
}

export const maintainedSites: MaintainedSiteGroup[] = [
  {
    id: "nextjs-strapi",
    stackLabel: "Next.js + Strapi CMS",
    scopeNote:
      "Imported WordPress files & database and converted into fresh Next.js + Strapi CMS sites",
    sites: [
      { name: "srivari.org", role: "Next.js · Strapi" },
      { name: "starnetworkindia.com", role: "Next.js · Strapi" },
      { name: "hopechennai.com", role: "Next.js · Strapi" },
      { name: "scopex.in", role: "Next.js · Strapi" },
      { name: "instrumentscare.com", role: "Next.js · Strapi" },
    ],
  },
  {
    id: "wordpress",
    stackLabel: "WordPress & Security Recovery",
    scopeNote: "UI fixes, maintenance & malware / virus cleanup",
    sites: [
      { name: "mastrowin.com", role: "Maintained" },
      { name: "rrase.com", role: "Maintained" },
      { name: "srmbrc", role: "Maintained" },
      { name: "odoobots.com", role: "Maintained" },
      { name: "srmihm", role: "Maintained" },
      {
        name: "hellotamilcinema.com",
        role: "Maintenance & Virus Cleanup",
        highlight: "Malware Removed",
      },
      {
        name: "asvrl.com",
        role: "Maintenance & Virus Cleanup",
        highlight: "Malware Removed",
      },
    ],
  },
  {
    id: "html",
    stackLabel: "HTML / Static Business Sites",
    scopeNote: "Frontend layout fixes & site maintenance",
    sites: [
      { name: "Viruksham Promoters", role: "Maintained" },
      { name: "ithlatech.com", role: "Maintained" },
    ],
  },
];
