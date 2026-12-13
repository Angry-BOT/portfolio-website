import Globe from "./globe";
import ThemeToggle from "./theme-toggle";
import PortfolioIcon from "./portfolio-icon";
import PortfolioInteractions from "./portfolio-interactions";
import Walkthrough from "./walkthrough";

const resume = "https://drive.google.com/file/d/1mvgj97akaX7njDnKi-RsIO_-erzbAaFj/view?usp=sharing";
const email = "mailto:shailo199925@gmail.com";
const linkedin = "https://www.linkedin.com/in/shaileshdas12/";
const github = "https://github.com/Angry-BOT";

const roles = [
  {
    name: "T-Mobile", logo: "/portfolio/t-mobile-wordmark-c7e128b.png", title: "Senior Software Engineer",
    date: "Dec 2025 – Present", copy: "I joined TMUS Global Solutions as one of the first 30 people in the office. On the EDX AI team, I led development of T-Crawl for T-Mobile’s web and mobile apps.",
  },
  {
    name: "Meltwater", logo: "/assets/mw-logo.svg", title: "Software Engineer II",
    date: "Jan 2025 – Nov 2025", copy: "I worked on Klear, where marketing teams use AI-assisted search to discover creators, manage campaigns and track payments. I also explored new features across the Meltwater suite.",
  },
  {
    name: "ADP", logo: "/assets/adp-logo.svg", title: "Senior Member Technical",
    date: "Oct 2023 – Jan 2025", copy: "I built enterprise payroll software and helped develop Lyric, ADP’s human capital management platform.",
  },
  {
    name: "HighRadius", logo: "/assets/hrc-logo.svg", title: "Associate Software Engineer I",
    date: "Apr 2020 – Sep 2023", copy: "I started as an intern building accounts receivable tools. From June 2021, I built backend automation for over 20 customers and designed a Node.js API framework that cut web posting time by about 40%.",
  },
];

const projects = [
  {
    title: "Krackjack", icon: "microphone", text: "Practice interviews with live transcription and AI response suggestions.",
    links: [["Frontend", github + "/krackjack_ui"], ["Backend", github + "/krackjack_service"]],
  },
  {
    title: "Simple RAG App", icon: "book", text: "Ask questions about a document and check the passages behind each answer.",
    links: [["Source", github + "/simple-rag-app"]],
  },
  {
    title: "Nordetect", icon: "sensor", text: "Track nitrogen levels from field sensors and flag readings outside the expected range.",
    links: [["Source", github + "/nordetect-app"]],
  },
  {
    title: "Shaka Design Lab", icon: "work", text: "A portfolio for an interior design studio, built around the spaces they create.",
    links: [["Site", "https://shakadesignlab.com/"], ["Source", github + "/shaka-design-lab-website"]],
  },
];

function Arrow({ direction = "out" }) {
  return <svg className={"arrow " + direction} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>;
}

function Brand() {
  return <a className="brand" href="#home" aria-label="Shailesh Das, home">SD<span>.</span></a>;
}

function Header() {
  return (
    <header className="shell mast">
      <Brand />
      <nav aria-label="Portfolio"><a href="#work">Work</a><a href="#approach">Approach</a><a href="#about">About</a></nav>
      <div className="utilities"><ThemeToggle /><a className="talk" href="#contact">Let’s talk <Arrow /></a></div>
    </header>
  );
}

function Hero() {
  return (
    <div id="home" className="opening">
      <Header />
      <section className="hero shell" aria-labelledby="title">
        <Globe />
        <div className="intro">
          <a className="identity" href={linkedin} data-enter>
            <img src="/portfolio/shailesh-linkedin.jpg" alt="" width="68" height="68" fetchPriority="high" />
            <span><strong>Shailesh Das</strong>Senior Software Engineer at T-Mobile</span>
          </a>
          <h1 id="title"><span data-enter>I put AI agents</span> <em data-enter>to work.</em></h1>
          <p data-enter>I help teams find the work worth automating, build AI agents around it, and measure what gets better.</p>
          <div className="actions" data-enter>
            <a className="button" href="#work">Explore my work <Arrow direction="down" /></a>
            <a className="text-link" href={resume}>Résumé <Arrow /></a>
          </div>
        </div>
      </section>
      <aside className="shell companies" aria-label="Experience">
        <p className="label">Where I’ve worked</p>
        <div>{roles.map(({ name, logo }, i) =>
          <a href={"#role-" + i} key={name} aria-label={name + " experience"}><img src={logo} alt={name} /></a>
        )}</div>
      </aside>
    </div>
  );
}

function Work() {
  return (
    <section className="shell section" id="work">
      <p className="label" data-rise>Featured work &nbsp; / &nbsp; T-Mobile</p>
      <div className="feature">
        <div data-rise>
          <h2>Finding bugs<br/><em>42% faster.</em></h2>
          <p>After every release, testers have to check the same customer journeys across web, iOS and Android. I led development of <strong>T-Crawl</strong>, an AI agent that takes the first pass.</p>
          <p>A tester describes a goal. The agent explores the app and reports what went wrong. People review the findings. That helped T-Mobile teams find bugs 42% faster after deployment.</p>
        </div>
        <Walkthrough />
      </div>
      <h3 className="label projects-title" data-rise>Independent projects</h3>
      <ul className="projects">
        {projects.map(({ title, text, links, icon }) => (
          <li key={title} data-rise>
            <h4><PortfolioIcon name={icon} />{title}</h4>
            <p>{text}</p>
            <div>{links.map(([label, href]) => <a className="text-link" key={label} href={href} aria-label={title + " " + label}>{label} <Arrow /></a>)}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const steps = [
  ["Follow one task", "Show me the last time someone did it. Where did they wait, copy data, or make a judgment call? We’ll pick one bottleneck and measure what it costs today."],
  ["Build the smallest useful agent", "I connect the tools it needs for one complete task. We decide what it can do alone, where a rule is enough, and when a person needs to step in."],
  ["Test it against real failures", "We replay past mistakes and compare results with the current process. For a QA agent, that means tracking missed bugs and false alarms alongside time saved."],
  ["Roll it out with the team", "We start with a few people, watch failed runs, response times and cost, and turn new failures into tests. We expand when the results justify it."],
];

function Approach() {
  return (
    <section id="approach" className="contrast">
      <div className="shell section split">
        <div data-rise><p className="label">My approach</p><h2>Where can AI<br/><em>help your team?</em></h2></div>
        <div className="steps">
          {steps.map(([title, copy], i) => (
            <details name="approach" key={title} open={i === 0} data-rise>
              <summary><span className="count">0{i+1}</span>{title}<span className="plus" aria-hidden="true"/></summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="shell section">
      <div className="split bio">
        <div data-rise><p className="label">About me</p><h2>I like taking<br/><em>things apart.</em></h2></div>
        <div data-rise>
          <p>I’m Shailesh, an engineer in Hyderabad, India. I’ve spent 6+ years in software, including internships, and 2+ years working with AI.</p>
          <p>A question I keep coming back to is how to test an agent when it can take a different route every time. I work with the Claude Agent SDK, LangChain and LangGraph, and I’m especially interested in how to spot a bad decision inside a run that looks successful.</p>
          <p>Outside work, I follow the race between satellite and mobile networks. I also like reverse engineering software, gaming and building connected devices with AI.</p>
        </div>
      </div>
      <h3 className="label projects-title" id="experience">Experience</h3>
      {roles.map(({ name, title, date, copy }, i) => (
        <details className="role" id={"role-" + i} key={name} data-rise>
          <summary><b>{name}</b><span>{title}</span><small>{date}</small><span className="plus" aria-hidden="true"/></summary>
          <p>{copy}</p>
        </details>
      ))}
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact">
      <div className="shell">
        <div className="invitation" data-rise>
          <p className="label">Get in touch</p>
          <h2>What’s slowing<br/><em>your team down?</em></h2>
          <a href={email} className="button">shailo199925@gmail.com <Arrow /></a>
        </div>
        <div className="signoff">
          <Brand />
          <span>© 2026 Shailesh Das</span>
          <details className="colophon">
            <summary>Built with Codex</summary>
            <p>I built this site with Codex, Next.js and GSAP. The globe draws dots along Natural Earth coastlines on a canvas, turns toward Hyderabad and comes to rest. The local time updates every minute.</p>
          </details>
          <a href={linkedin}>LinkedIn <Arrow /></a>
          <a href={github}>GitHub <Arrow /></a>
          <a href="#home" aria-label="Back to top"><Arrow direction="up" /></a>
        </div>
      </div>
    </footer>
  );
}

export default function PortfolioPage() {
  return <><a className="skip" href="#work">Skip to work</a><main><Hero /><Work /><Approach /><About /></main><Contact /><PortfolioInteractions /></>;
}
