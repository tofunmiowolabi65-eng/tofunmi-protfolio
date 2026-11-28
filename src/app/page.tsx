import Image from "next/image";
import ContactForm from "./contact-form";

const quickActions = [
  { label: "Explore selected work", detail: "Two projects, built with intent", href: "#work", primary: true },
  { label: "A 30-second introduction", detail: "A little about how I build", href: "#about" },
  { label: "Open Neylo", detail: "Media workspace · live product", href: "https://neylo.vercel.app/", external: true },
  { label: "Open GradeTrack", detail: "GPA & CGPA calculator", href: "https://gpa-cgpa-calculator-mauve.vercel.app/", external: true },
  { label: "GitHub profile", detail: "Code, projects, and experiments", href: "https://github.com/tofunmiowolabi65-eng", external: true },
  { label: "Start a conversation", detail: "Email or call me", href: "#contact" },
];

const projects = [
  {
    number: "01",
    name: "Neylo",
    type: "MEDIA WORKSPACE / SAAS",
    description: "A calm, cloud-backed home for the images and videos people want to keep close. Built around private libraries, direct uploads, and a simple way to find everything again.",
    stack: ["Next.js", "TypeScript", "Cloudinary", "PostgreSQL"],
    href: "https://neylo.vercel.app/",
    repo: "https://github.com/tofunmiowolabi65-eng/neylo",
    glyph: "N",
    visual: "project-visual-neylo",
  },
  {
    number: "02",
    name: "GradeTrack",
    type: "STUDENT TOOL / PRODUCTIVITY",
    description: "A focused GPA and CGPA calculator that helps students organize courses and semesters and make academic progress easier to understand.",
    stack: ["Next.js", "React", "TypeScript", "MongoDB"],
    href: "https://gpa-cgpa-calculator-mauve.vercel.app/",
    repo: "https://github.com/tofunmiowolabi65-eng/gpa-cgpa-calculator",
    glyph: "G",
    visual: "project-visual-gradetrack",
  },
];

const skillGroups = [
  { number: "01", title: "Frontend Development", description: "Building responsive and accessible user interfaces.", skills: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "React", "Next.js"] },
  { number: "02", title: "Backend Development", description: "Building application logic, APIs, and data systems.", skills: ["Node.js", "Express", "REST APIs", "MongoDB", "PostgreSQL", "Authentication", "Cloudinary"] },
  { number: "03", title: "Tools & Deployment", description: "Managing code and deploying web applications.", skills: ["Git", "GitHub", "Vercel", "Responsive design"] },
];

const credentials = [
  { title: "Frontend Developer", year: "2025" },
  { title: "Backend Developer", year: "2026" },
  { title: "Full-Stack Developer", year: "2026" },
  { title: "Python Programming", year: "2024" },
];

function MedalIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="5.3" /><path d="m9 12.4-1.2 8 4.2-2.1 4.2 2.1-1.2-8M10 8l1.3 1.3L14.2 6.5" /></svg>;
}

function SocialLinks() {
  return (
    <div className="social-links" aria-label="Contact links">
      <a href="https://github.com/tofunmiowolabi65-eng" target="_blank" rel="noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 .1.7 2.3 4.1 1.61.1-.73.4-1.23.72-1.51-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" /></svg></a>
      <a href="mailto:tofunmiowolabi65@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></a>
      <a href="tel:09134121548" aria-label="Call 09134121548"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2" /><path d="M10 5h4M11 18.5h2" /></svg></a>
    </div>
  );
}

export default function Home() {
  return (
    <main className="portfolio-shell" id="top">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Tofunmi Owolabi, home"><span className="wordmark-monogram">T<span>.</span></span><span>TOFUNMI<span className="wordmark-muted"> / DEVELOPER</span></span></a>
        <nav className="topnav" aria-label="Main navigation"><a href="#about">About</a><a href="#work">Work</a><a href="#skills">Skills</a><a href="#credentials">Credentials</a><a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a></nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> INDEPENDENT DEVELOPER <span className="eyebrow-divider">/</span> OPEN TO GOOD IDEAS</div>
          <p className="hero-overline">DIGITAL PRODUCTS, BUILT WITH CARE</p>
          <h1 id="hero-title">I build things<br />that feel <em>right.</em></h1>
          <p className="hero-description">I&apos;m Tofunmi Owolabi, a full-stack developer who builds useful web experiences, thoughtful interfaces, and products that solve real problems.</p>
          <div className="hero-actions"><a className="button button-solid" href="#work">Explore my work <span aria-hidden="true">↘</span></a><a className="text-link" href="#contact">Have a project in mind? <span aria-hidden="true">↗</span></a></div>
          <div className="hero-meta"><div><p className="meta-label">FOCUS</p><span>Web apps · Product UI · APIs</span></div><div><p className="meta-label">APPROACH</p><span>Curious · practical · iterative</span></div></div>
        </div>

        <aside className="command-card" aria-label="Quick actions">
          <div className="command-topline"><span><i className="command-light" /> QUICK ACTIONS</span><span className="command-version">[ 06 ]</span></div>
          <div className="command-heading">Where would you<br />like to go?</div>
          <div className="command-list">{quickActions.map((action, index) => <a className={`command-item${action.primary ? " command-item-primary" : ""}`} href={action.href} key={action.label} target={action.external ? "_blank" : undefined} rel={action.external ? "noreferrer" : undefined}><span className="command-number">0{index + 1}</span><span className="command-text"><strong>{action.label}</strong><small>{action.detail}</small></span><span className="command-arrow" aria-hidden="true">↗</span></a>)}</div>
          <div className="command-footer"><span>TIP: PICK A PATH TO EXPLORE</span><span>↵</span></div>
        </aside>
        <div className="hero-stamp" aria-hidden="true"><span>THOUGHTFUL<br />BY DESIGN</span><b>✳</b></div>
      </section>

      <div className="ticker" aria-label="Areas of work"><div className="ticker-track"><span>FRONTEND ENGINEERING</span><b>✳</b><span>PRODUCT THINKING</span><b>✳</b><span>BACKEND SYSTEMS</span><b>✳</b><span>DETAIL-DRIVEN DESIGN</span><b>✳</b><span>FRONTEND ENGINEERING</span><b>✳</b><span>PRODUCT THINKING</span><b>✳</b><span>BACKEND SYSTEMS</span><b>✳</b><span>DETAIL-DRIVEN DESIGN</span><b>✳</b></div></div>

      <section className="about-section section-wrap" id="about">
        <div className="section-marker"><span>01</span><span>THE PERSON BEHIND THE PIXELS</span></div>
        <div className="about-grid"><div className="portrait-wrap"><div className="portrait-frame"><Image src="/profile.jpg" alt="Tofunmi Owolabi" width={640} height={800} priority className="portrait-image" /></div><div className="portrait-caption"><span>TOFUNMI OWOLABI</span><span>DEVELOPER / BUILDER</span></div><span className="portrait-coordinate">INDEPENDENT BUILD · 2026</span></div><div className="about-copy"><p className="section-kicker">A LITTLE CONTEXT</p><h2>Curious mind.<br /><em>Practical maker.</em></h2><p>I like taking an idea from the first rough sketch to a product someone can actually use. That means thinking through the small details, building the interface, connecting the systems behind it, and making the whole experience feel clear.</p><p>My work is a mix of frontend, backend, and product thinking. I&apos;m still learning with every build, and I care about making the next one better than the last.</p><a className="text-link underlined" href="https://github.com/tofunmiowolabi65-eng" target="_blank" rel="noreferrer">A bit more of what I do <span aria-hidden="true">↗</span></a></div></div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-marker"><span>02</span><span>SELECTED BUILDS</span></div>
        <div className="section-heading-row"><div><p className="section-kicker">A FEW THINGS I&apos;VE PUT INTO THE WORLD</p><h2>Made to be <em>useful.</em></h2></div><p className="section-aside">Real problems, considered solutions.<br />More projects are on the way.</p></div>
        <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.name}><div className={`project-visual ${project.visual}`}><div className="visual-top"><span>PROJECT / {project.number}</span><span>LIVE ↗</span></div><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="project-glyph">{project.glyph}<span>.</span></div><div className="visual-bottom"><span>{project.type}</span><span>↗</span></div></div><div className="project-info"><div className="project-title-row"><div><span className="project-number">/{project.number}</span><h3>{project.name}</h3></div><a className="round-arrow" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.name}`}>↗</a></div><p>{project.description}</p><div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={project.href} target="_blank" rel="noreferrer">VISIT PROJECT <span>↗</span></a><a href={project.repo} target="_blank" rel="noreferrer">SOURCE CODE <span>↗</span></a></div></div></article>)}</div>
      </section>

      <section className="stack-section section-wrap" id="skills">
        <div className="section-marker"><span>03</span><span>TOOLS I REACH FOR</span></div><div className="stack-heading"><p className="section-kicker">MY CURRENT TOOLKIT</p><h2>Good tools.<br /><em>Better questions.</em></h2></div><div className="stack-list">{skillGroups.map((group) => <article className="stack-row" key={group.number}><span className="stack-index">{group.number}</span><div><h3>{group.title}</h3><p>{group.description}</p></div><div className="stack-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div><span className="stack-plus" aria-hidden="true">+</span></article>)}</div>
      </section>

      <section className="credentials-section section-wrap" id="credentials">
        <div className="section-marker"><span>04</span><span>DEVELOPMENT MILESTONES</span></div><p className="section-kicker credentials-kicker">LEARNING, BUILDING, GROWING</p><h2 className="credentials-title">Credentials,<br /><em>verified.</em></h2><div className="credential-list">{credentials.map((credential) => <article className="credential-row" key={credential.title}><span className="credential-seal"><MedalIcon /></span><div className="credential-copy"><h3>{credential.title}</h3><p>{credential.year}</p></div></article>)}</div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="section-marker"><span>05</span><span>THE NEXT GOOD THING</span></div><div className="contact-card"><div className="contact-orbit" aria-hidden="true">✳</div><p className="section-kicker">HAVE SOMETHING IN MIND?</p><h2>Let&apos;s build something<br />worth <em>remembering.</em></h2><p className="contact-intro">Tell me about the product, the deadline and the ambition. I&apos;d love to hear what you&apos;re building.</p><div className="contact-location">⌖ Available for projects worldwide</div><SocialLinks /><div className="contact-details"><a href="mailto:tofunmiowolabi65@gmail.com">tofunmiowolabi65@gmail.com</a><span>·</span><a href="tel:09134121548">09134121548</a></div><ContactForm /></div>
      </section>

      <footer className="footer"><a className="footer-mark" href="#top">TOFUNMI<span>.</span></a><span>DESIGNED &amp; BUILT WITH CARE · 2026</span><nav><a href="#work">Work</a><a href="#credentials">Credentials</a><a href="#contact">Contact</a></nav><a href="#top">BACK TO TOP ↑</a></footer>
    </main>
  );
}
