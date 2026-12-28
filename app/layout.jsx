import "./portfolio.css";
import "./fonts.css";
import { initializeTheme } from "./theme-preference";
import { siteUrl, description, portrait } from "./profile";

const title = "Shailesh Das | AI Engineer – AI Agents & System Design";
const images = [{ url: portrait, alt: "Shailesh Das", width: 200, height: 200 }];

export const metadata = {
  title,
  description,
  authors: [{ name: "Shailesh Das" }],
  alternates: { canonical: siteUrl, types: { "text/plain": "/llms.txt" } },
  openGraph: { type: "profile", url: siteUrl, title, description, images },
  twitter: { card: "summary", title, description, images },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
        {children}
      </body>
    </html>
  );
}
