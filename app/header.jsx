import HyderabadTime from "./hyderabad-time";
import PortfolioIcon from "./portfolio-icon";
import ThemeToggle from "./theme-toggle";

const buildNotes = [
  {
    title: "Design around the work",
    icon: "work",
    copy: "I used Codex to build this portfolio around a real project, T-Crawl. The interactive example shows how a tester can review an agent’s findings.",
  },
  {
    title: "Draw the globe",
    icon: "sensor",
    copy: "I turned Natural Earth coastlines into rows of dots. A canvas projects them onto a sphere and places the marker at Hyderabad’s coordinates.",
  },
  {
    title: "Bring it to life",
    icon: "spark",
    copy: "GSAP turns the globe toward India and Lenis smooths scrolling. With reduced motion enabled, the globe starts in place.",
  },
  {
    title: "Preview every change",
    icon: "github",
    copy: "Next.js exports the site as static files. Each GitHub pull request gets a Netlify preview so I can test the design before it goes live.",
  },
];

function BuildNotes() {
  return (
    <details className="ind-build-menu">
      <summary className="ind-build-trigger" aria-label="How I built this site">
        <PortfolioIcon name="harness" />
        <span className="ind-build-trigger-label">How I built this</span>
        <span className="ind-build-trigger-short" aria-hidden="true">Build</span>
      </summary>
      <div className="ind-build-flyout">
        <section className="ind-build-panel" aria-labelledby="ind-build-title" tabIndex={0} data-lenis-prevent>
          <h2 id="ind-build-title">How I built this site</h2>
          <ol className="ind-build-steps">
            {buildNotes.map(({ title, icon, copy }) => (
              <li key={title}>
                <span className="ind-build-icon"><PortfolioIcon name={icon} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </details>
  );
}

export default function Header({ resumeUrl }) {
  return (
    <header className="ind-head shell">
      <a className="ind-mark" href="#home" aria-label="Shailesh Das, home"><span className="ind-wordmark-text" aria-hidden="true">SHAILESH DAS</span><span className="ind-logo" aria-hidden="true">S<i></i>D</span></a>
      <nav className="ind-navigation" aria-label="Portfolio">
        <div className="ind-nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="ind-quick-contact" href="#contact" inert><img src="/portfolio/shailesh-linkedin.jpg" alt="" />{"Let’s talk "}<span aria-hidden="true">↗</span></a>
        <BuildNotes />
        <ThemeToggle />
        <span className="ind-scroll-progress" aria-hidden="true" />
      </nav>
      <div className="ind-utility">
        <p><span>Hyderabad</span><HyderabadTime /></p>
        <a className="ind-resume" href={resumeUrl} aria-label="Résumé"><PortfolioIcon name="document" /><span className="ind-resume-label">Résumé <span aria-hidden="true">↗</span></span></a>
      </div>
    </header>
  );
}
