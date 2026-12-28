import { Fragment } from "react";
import CompanyName from "./company-name";
import { siteUrl, description, portrait } from "./profile";
import Horizon from "./horizon";
import HeroPortrait from "./hero-portrait";
import ProjectPreview from "./project-preview";
import Rink from "./lake";
import Metro from "./metro";
import CareerFields from "./career-fields";
import { Controls, Companion, MotionButton, RoleLabel } from "./portfolio-interactions";
import HyderabadTime from "./hyderabad-time";
import PortfolioIcon from "./portfolio-icon";
import { Pixel, Sprite } from "./pixels";
import Workflow from "./workflow";
import SiteNotes from "./site-notes";

const email = "mailto:shailo199925@gmail.com";
const contactLinks = [
  { label: "GitHub", icon: "github", href: "https://github.com/Angry-BOT" },
  { label: "LinkedIn", icon: "linkedin", href: "https://in.linkedin.com/in/shaileshdas12" },
  { label: "Email", icon: "email", href: email },
];

const employers = [
  {
    id: "tmus", year: "Dec ’25", company: "T-Mobile US", role: "Senior Software Engineer · EDX AI Team",
    dates: "Dec 2025–present",
    description: <>I led development of T-Crawl, an autonomous QA agent for T-Mobile. Testers describe a flow on web, iOS, or Android. T-Crawl explores it and reports bugs for human review. Teams found bugs <strong>42% faster</strong> after production releases.</>,
  },
  {
    id: "meltwater", year: "Jan ’25", company: "Meltwater", role: "Software Engineer II · Klear",
    dates: "Jan–Nov 2025",
    description: "I maintained and improved Klear, Meltwater’s platform for AI-assisted creator search, campaign management, and payment tracking. I also developed and researched features for the wider suite.",
  },
  {
    id: "adp", year: "2023", company: "ADP", role: "Senior Member Technical · Lyric",
    dates: "Oct 2023–Jan 2025",
    description: "I built payroll software for large enterprises, led technical initiatives, and helped develop Lyric, a human capital management platform for businesses of all sizes.",
  },
  {
    id: "highradius", year: "2020", company: "HighRadius", role: "Associate Software Engineer I · Deduction Management System",
    dates: "Jun 2021–Sep 2023",
    description: <>My Node.js REST API framework cut web posting time by <strong>about 40%</strong>. I deployed backend automation for <strong>20+ customers</strong>.</>,
    earlier: "I built an accounts receivable tool with payment predictions and interactive analytics. On the CPA product, I built Java and Spring apps backed by SQL, fixed framework bugs, and wrote tests.",
  },
];

const projects = [
  {
    name: "Shaka Design Lab", icon: "work", type: "Freelance",
    result: "A portfolio for an interior design studio.",
    href: "https://shakadesignlab.com/",
    repo: { label: "Source", href: "https://github.com/Angry-BOT/shaka-design-lab-website" },
  },
  {
    name: "Krackjack", icon: "microphone", type: "Interview prep",
    result: "A prototype that transcribes speech live and suggests AI practice responses.",
    href: "https://github.com/Angry-BOT/krackjack_ui",
    repo: { label: "Backend", href: "https://github.com/Angry-BOT/krackjack_service" },
  },
  {
    name: "Simple RAG App", icon: "book", type: "Document Q&A",
    result: "Ask questions about PDF, text, or HTML files and get answers with citations.",
    href: "https://github.com/Angry-BOT/simple-rag-app",
  },
  {
    name: "Nordetect", icon: "sensor", type: "Agricultural IoT",
    result: "Monitor device readings, chart nitrogen trends, and flag threshold violations.",
    href: "https://github.com/Angry-BOT/nordetect-app",
  },
];

function Socials() {
  return <div className="socials">
    {contactLinks.map(({ label, href, icon }) => (
      <a key={label} href={href} aria-label={label} title={label}>
        <PortfolioIcon name={icon} />
      </a>
    ))}
  </div>;
}

function TypeLine({ children, start }) {
  return <span className="type-line" aria-hidden="true">{[...children].map((letter, i) => (
    <span className="letter" key={i} data-glyph={letter} style={{"--i": start + i, "--order": i}}>
      <span><span>{letter}</span></span>
    </span>
  ))}</span>;
}

function HeadingWords({ text }) {
  return text.split(" ").map((word, i) => <Fragment key={i}>
    {i > 0 && " "}<span className="mask"><span>{word}</span></span>
  </Fragment>);
}

function Heading({ lead, end }) {
  return <h2><HeadingWords text={lead} />{" "}<em><HeadingWords text={end} /></em></h2>;
}

function Hero() {
  return <section className="hero" id="ind-home" aria-labelledby="intro">
    <div className="wrap intro">
      <HeroPortrait />
      <RoleLabel />
      <h1 id="intro" aria-label="I build agents that get things done.">
        <TypeLine start={0}>I build agents that</TypeLine>{" "}
        <TypeLine start={19}>get things done.</TypeLine>
      </h1>
      <p>Hey, I’m <strong>Shailesh Das</strong>, an AI Engineer based in Hyderabad, India. I build AI agents, design scalable systems, and create agentic workflows that make everyday work a little easier.</p>
      <div className="actions">
        <a className="cta" href="#ind-project-index">Explore my work <span aria-hidden="true">↘</span></a>
        <Socials />
      </div>
    </div>
    <div className="city">
      <Horizon />
      <Companion name="Claude" />
      <Companion name="Codex" />
    </div>
    <div className="hud wrap">
      <span><Pixel name="pin" /> Hyderabad, IN<HyderabadTime /></span>
      <a href="#ind-about">Scroll <span aria-hidden="true">↓</span></a>
      <MotionButton />
    </div>
  </section>;
}

function Level({ number, children }) {
  return <p className="eyebrow level" data-enter><span>{number} /</span> {children}</p>;
}

function About() {
  return <section id="ind-about" className="wrap chapter">
    <div className="bio" id="about">
      <div>
        <Level number="01">About</Level>
        <Heading lead="Curious by nature." end="Engineer by choice." />
        <div className="portrait" aria-hidden="true"><img src="/portfolio/avatar.svg" width="68" height="68" alt="" /><i /></div>
      </div>
      <div className="prose" data-enter>
        <p>I’ve always been the kind of person who wants to know what happens under the hood. Whether it’s reverse engineering an application or figuring out why an AI agent made a particular decision, curiosity is what keeps me building.</p>
        <p>Over the past six years, I’ve worked across enterprise payroll, influencer marketing, and AI-powered automation. For the last two, my focus has been on <mark>AI agents, agentic workflows, and system design.</mark></p>
        <p>At <CompanyName>T-Mobile US</CompanyName>, I led the development of <a href="#ind-company-tmus">T-Crawl</a>, an autonomous QA agent that helped teams discover bugs <mark>42% faster</mark> after production releases.</p>
        <p><mark>Claude Code and Codex</mark> are part of my everyday engineering toolkit. I enjoy experimenting with how AI can help me think through architecture, write code, and challenge my own assumptions.</p>
        <p>Outside work, I’m usually gaming, tinkering with AI-enabled IoT devices, or exploring a new technology that caught my attention.</p>
      </div>
    </div>
    <h3 className="eyebrow ruled" data-enter>
      Career highlights
    </h3>
    <CareerFields />
  </section>;
}

const marks = {
  highradius: ["/assets/hrc-logo.svg", 190, 41, 37],
  adp: ["/assets/adp-logo.svg", 70, 32, 70],
  meltwater: ["/assets/mw-logo.svg", 327.2, 37.8, 90],
  tmus: ["/portfolio/t-mobile-wordmark-c7e128b.png", 300, 61, 50],
};

function EmployerMark({ id }) {
  const [href, width, height, markWidth] = marks[id];
  return <svg aria-hidden="true" className={"employer-mark " + id} viewBox={`0 0 ${markWidth} ${height}`}>
    <svg width={markWidth} height={height} overflow="hidden">
      <image href={href} width={width} height={height} />
    </svg>
  </svg>;
}

function Experience() {
  const route = employers.toReversed();
  return <section className="wrap chapter" id="experience">
    <Level number="02">Experience</Level>
    <Heading lead="Where I’ve" end="worked." />
    <p className="story-line" data-enter>I started by predicting when customers would pay. Today, I build agents that help testers find what broke after a release.</p>
    <Metro stops={route.map(({ id, company, year }) => ({ id, company, year }))}>
      {route.map(({ company, id, role, dates, description, earlier }) => (
        <article key={id} id={"ind-company-" + id} tabIndex={-1}>
          <div className="company-title">
            <EmployerMark id={id} />
            <h3>{id === "tmus" ? <CompanyName>{company}</CompanyName> : <a href={"#ind-company-" + id}>{company}</a>}</h3>
          </div>
          <div className="role">
            {earlier && <><h4>Internships</h4><p className="place">Apr 2020–Jun 2021</p><p>{earlier}</p></>}
            <h4>{role}</h4>
            <p className="place">{dates} · Hyderabad · {earlier ? "On-site" : "Hybrid"}</p>
            <p>{description}</p>
          </div>
        </article>
      ))}
    </Metro>
    <div id="skills" data-enter>
      <h3 className="eyebrow ruled">Engineering in the AI era</h3>
      <Workflow />
    </div>
  </section>;
}

function Projects() {
  return <section className="wrap chapter" id="ind-project-index">
    <Level number="03">Work</Level>
    <Heading lead="Things I’ve" end="built." />
    <p className="story-line" data-enter>That curiosity follows me home. Alongside freelance work, I experiment with speech, document search, and connected devices.</p>
    <ul className="projects">
      {projects.map(({ name, icon, type, result, href, repo }, index) => (
        <li key={name}>
          <a className="project" href={href}>
            <span className="stop-number">0{index+1}</span>
            <div><h3>{name}</h3><p>{result}</p></div>
            <span className="kind"><PortfolioIcon name={icon} />{type}</span>
            <Pixel name="arrow" />
          </a>
          <ProjectPreview icon={icon} href={href} name={name} />
          {repo && <a className="source" href={repo.href} aria-label={name + " " + repo.label}><PortfolioIcon name="github" />{repo.label}</a>}
        </li>
      ))}
    </ul>
  </section>;
}

function Contact() {
  return <footer id="ind-contact">
    <div className="footer-grid">
      <div className="footer-id">
        <a href="#ind-home">Shailesh Das</a>
        <div className="signoff">
          <span>Made with <Pixel name="heart" /> by me and Codex <Sprite name="Codex" /></span>
          <span>© 2026 Shailesh Das · V5.1</span>
        </div>
      </div>
      <nav aria-label="Explore">
        <h2>Explore</h2>
        <a href="#ind-about">About</a>
        <a href="#experience">Experience</a>
        <a href="#ind-project-index">Work</a>
        <a href="#ind-home">Back to start ↑</a>
      </nav>
      <nav aria-label="Connect">
        <h2>Connect</h2>
        {contactLinks.map(({ label, href, icon }) => <a key={label} href={href}><PortfolioIcon name={icon} />{label}</a>)}
      </nav>
      <div id="contact">
        <h2>04 / Contact</h2>
        <a href={email}>Let’s build something.</a>
        <a className="email-address" href={email}>{email.slice(7)} <Pixel name="arrow" /></a>
      </div>
      <SiteNotes />
    </div>
    <Rink />
  </footer>;
}

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  mainEntity: {
    "@type": "Person",
    name: "Shailesh Das",
    jobTitle: "AI Engineer",
    description,
    url: siteUrl,
    image: portrait,
    homeLocation: { "@type": "Place", name: "Hyderabad, India" },
    sameAs: contactLinks.filter(link => link.href.startsWith("https:")).map(link => link.href),
    knowsAbout: ["AI agents", "Agentic workflows", "System design", "Claude Code", "Codex", "Test automation"],
    worksFor: {
      "@type": "Organization",
      name: "TMUS Global Solutions",
      parentOrganization: { "@type": "Organization", name: "T-Mobile US" },
    },
  },
  mentions: projects.map(({ name, result, href }) => ({
    "@type": "CreativeWork", name, description: result, url: href,
  })),
};

export default function PortfolioPage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }} />
    <Controls />
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
    </main>
    <Contact />
  </>;
}
