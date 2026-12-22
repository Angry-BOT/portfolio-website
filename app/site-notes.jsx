import { Pixel } from "./pixels";
import PortfolioIcon from "./portfolio-icon";

const repository = "https://github.com/Angry-BOT/portfolio-website";

const notes = [
  ["spark", "From a comment to a punchline", "I annotate previews in the browser and work through the changes with Codex. That’s how “Software Engineer” got crossed out and “Nah!” made it onto the page."],
  ["work", "A piece of Hyderabad", "ImageGen made the earlier glass and pixel art. Now I draw the skyline in SVG. Auto uses your clock to swap the sun for a moon at 6 PM and bring it back at 6 AM."],
  ["harness", "Type in motion", "The browser handles scrolling. GSAP ScrollTrigger reveals the headings and rolls the career counters into place. With reduced motion on, the numbers appear immediately."],
  ["gamepad", "The skating rink", "A canvas draws the lake and three layers of snow. Each flake wraps around the edge at its own speed. Move over the ice to steer Claude, then tap to jump."],
  ["github", "Preview and release", "Next.js builds static pages with the fonts bundled in. I keep release notes in Notion and check changes on a Netlify preview before merging the pull request on GitHub."],
  ["play", "The launch film", "I used Website to HyperFrames to plan the capture, then rendered the portfolio intro for LinkedIn with HeyGen’s HyperFrames CLI."],
];

// Newest first. Use a date for iterations that didn't have a version label.
const changes = [
  {
    date: "22 Dec 2026", title: "V5.1 · A quieter skyline", pr: 12,
    text: "A skyline that follows your local time replaced the full scenes. Hover over the headline to send a wave through the letters. I fixed the clipped counters, simplified the workflow to four steps and embedded Shaka’s live site in a scaled iframe.",
  },
  {
    date: "22 Dec 2026", title: "V5 · A day in Hyderabad", pr: 11,
    text: "I turned the portfolio into a pixel game. The desk, metro and arcade switched between day and night. Claude and Codex reacted to the pointer, and the footer became a skating rink.",
  },
  {
    date: "14 Dec 2026", title: "Native scrolling", pr: 10,
    text: "Removing Lenis gave the browser control of wheel and touch input. I tied the progress bar to scroll position and stopped the globe animation offscreen.",
  },
  {
    date: "13 Dec 2026", title: "V3 · Putting Hyderabad on the map", pr: 9,
    text: "I paired my LinkedIn portrait with a dotted globe that rotated toward India. With reduced motion enabled, it opened directly on Hyderabad.",
  },
  {
    date: "08 Dec 2026", title: "The first build notes", pr: 7,
    text: "The first notes credited Codex and explained how GSAP’s SplitText and ScrambleText animated the type. I also gave the company logos monochrome versions for dark mode.",
  },
  {
    date: "04 Dec 2026", title: "The glass redesign", pr: 6,
    text: "I rebuilt the site in Next.js, grouped career highlights into four interactive glass cards and added light and dark themes. Netlify started serving a static export.",
  },
  {
    date: "28 May 2025", title: "Scroll progress and GSAP", pr: 1,
    text: "I added a progress bar and used GSAP to reveal my skills and experience as you scrolled.",
  },
  {
    date: "May–Jun 2024", title: "The first portfolio", commit: "c7a56e27899166746fc16a6be88f9c5ef7d08573",
    text: "I built the first site in React, adapted the layout for phones and used Framer Motion to animate a custom cursor.",
  },
];

export default function SiteNotes() {
  return <div className="site-notes">
    <details id="build-notes">
      <summary>
        <PortfolioIcon name="harness" /> How I built this
        <span>Next.js · GSAP · Netlify</span>
        <Pixel name="plus" />
      </summary>
      <ul className="build-notes">
        {notes.map(([icon, title, text]) => (
          <li key={title}>
            <h3>{icon === "play" ? <Pixel name="play" /> : <PortfolioIcon name={icon} />}{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </details>
    <details id="changelog">
      <summary>
        <PortfolioIcon name="history" /> Changelog
        <span>2024 – 2026</span>
        <Pixel name="plus" />
      </summary>
      <ol className="change-list">
        {changes.map(({ date, title, text, pr, commit }) => (
          <li key={title}>
            <span>{date}</span>
            <div><h3>{title}</h3><p>{text}</p></div>
            <a href={repository + (pr ? "/pull/" + pr : "/commit/" + commit)}
              aria-label={title + (pr ? " on GitHub, pull request " + pr : " on GitHub, commit " + commit.slice(0, 7))}>
              {pr ? "PR #" + pr : commit.slice(0, 7)} <Pixel name="arrow" />
            </a>
          </li>
        ))}
      </ol>
    </details>
  </div>;
}
