const projects = [
  {
    number: "01",
    name: "Veutel E-Invoicing Portal",
    type: "Product interface · Web application",
    description:
      "A focused digital experience for an e-invoicing workflow, designed to make essential business tasks feel clear and approachable.",
    tags: ["Web application", "Product UI", "Business tools"],
  },
  {
    number: "02",
    name: "WordPress Business Websites",
    type: "Web design · CMS",
    description:
      "A collection of business websites built to give brands a polished online presence and a practical content editing experience.",
    tags: ["WordPress", "Responsive design", "CMS"],
  },
  {
    number: "03",
    name: "Moderniza",
    type: "Selected project",
    description:
      "A digital project from a growing portfolio of thoughtful web experiences and practical product work.",
    tags: ["Web development", "Product thinking"],
  },
  {
    number: "04",
    name: "CableWeave",
    type: "Selected project",
    description:
      "A project exploring clear, useful digital experiences from the first interaction to the finished detail.",
    tags: ["Web development", "Interface design"],
  },
];

const skills = [
  ["Frontend", "HTML · CSS · JavaScript · React"],
  ["Frameworks & tools", "Next.js · WordPress"],
  ["Programming", "JavaScript · PHP"],
  ["Database", "MySQL"],
  ["CMS", "WordPress"],
];

export default function Home() {
  return (
    <main>
      <nav className="topbar" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Yuvaraj H home">Yuvaraj H</a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="/resume.pdf" download>Resume <span aria-hidden="true">↗</span></a>
      </nav>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</p>
          <h1>Building thoughtful<br />digital <span>experiences.</span></h1>
          <p className="hero-intro">I&apos;m Yuvaraj, a frontend developer who enjoys turning ideas into clear, considered web experiences.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="/resume.pdf" download>Download resume <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-meta"><span>FRONTEND DEVELOPER</span><span>BASED IN INDIA</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of a creative workspace" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-card">
            <span className="card-label">DESIGNING WITH INTENTION</span>
            <div className="art-lines"><i /><i /><i /></div>
            <div className="art-card-footer"><span>IDEA → INTERFACE</span><span>✳</span></div>
          </div>
          <span className="art-note note-top">Curiosity, always.</span>
          <span className="art-note note-bottom">Made for people ↗</span>
          <span className="art-index">01 — 04</span>
        </div>
        <a className="scroll-cue" href="#work"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-heading">
          <div><p className="eyebrow">A FEW THINGS I&apos;VE WORKED ON</p><h2>Selected <span>work</span></h2></div>
          <p className="section-aside">A mix of product thinking, front-end craft<br />and useful details.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-visual visual-${project.number}`}>
                <span className="project-number">{project.number} / 04</span>
                {project.number === "01" ? <div className="mock-window"><div className="mock-top"><span /><span /><span /></div><div className="mock-content"><div className="mock-sidebar"><b /><i /><i /><i /></div><div className="mock-main"><small>OVERVIEW</small><b>Good morning,</b><b className="mock-accent">let&apos;s get to work.</b><div className="mock-stats"><i /><i /><i /></div></div></div></div> : project.number === "02" ? <div className="type-art"><span>Good things<br />are growing.</span><i>✳</i><small>BUSINESS, WITH A HUMAN TOUCH</small></div> : project.number === "03" ? <div className="shape-art"><span className="shape-orb" /><span className="shape-block" /><span className="shape-ring" /><small>MAKE ROOM<br />FOR WHAT&apos;S NEXT</small></div> : <div className="weave-art"><div className="weave-lines" /><span>Connect<br />the pieces.</span><small>CABLEWEAVE · 2025</small></div>}
              </div>
              <div className="project-info"><div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p></div><span className="project-arrow" aria-hidden="true">↗</span></div>
              <div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about"><div className="section-wrap about-layout">
        <div><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Good work starts<br />with <span>good questions.</span></h2></div>
        <div className="about-copy"><p className="about-lead">I care about making the web feel useful, intuitive and a little more human.</p><p>My work brings together frontend development, thoughtful interface decisions and a steady attention to the details people actually notice. I enjoy learning, collaborating and shaping ideas into experiences that work beautifully across screens.</p><a className="text-link" href="#contact">Let&apos;s get to know each other <span aria-hidden="true">↗</span></a></div>
      </div></section>

      <section className="skills-section section-wrap"><div className="section-heading"><div><p className="eyebrow">WHAT I BRING TO THE TABLE</p><h2>Tools of the <span>trade</span></h2></div><p className="section-aside">Always learning. Always refining<br />the way I work.</p></div>
        <div className="skills-list">{skills.map(([label, items], index) => <div className="skill-row" key={label}><span className="skill-index">0{index + 1}</span><h3>{label}</h3><p>{items}</p><span className="skill-mark">↗</span></div>)}</div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">HAVE A GOOD ONE IN MIND?</p><h2>Let&apos;s make<br />something <span>matter.</span></h2><a className="contact-email" href="mailto:Yuvaraj.hari1803@gmail.com">Yuvaraj.hari1803@gmail.com <span aria-hidden="true">↗</span></a><a className="button button-light" href="/resume.pdf" download>Download resume <span aria-hidden="true">↓</span></a><span className="contact-orbit" aria-hidden="true">✳</span></div></section>

      <footer className="footer section-wrap"><a className="wordmark" href="#home">Yuvaraj H</a><p>Thoughtfully made by Yuvaraj H</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
