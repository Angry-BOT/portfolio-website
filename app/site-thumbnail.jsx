"use client";

import { useEffect, useRef } from "react";

const desktopWidth = 1650;

export default function SiteThumbnail({ href, name }) {
  const frame = useRef(null);

  useEffect(() => {
    const el = frame.current;
    // Keep the desktop layout inside the thumbnail at every breakpoint.
    const observer = new ResizeObserver(([entry]) => {
      el.style.transform = `scale(${entry.contentRect.width / desktopWidth})`;
    });
    observer.observe(el.parentElement);
    return () => observer.disconnect();
  }, []);

  return <span className="site-thumbnail" inert>
    <iframe ref={frame} title={name + " homepage"} src={href}
      width={desktopWidth} height="913" loading="lazy" tabIndex={-1}
      referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin" />
  </span>;
}
