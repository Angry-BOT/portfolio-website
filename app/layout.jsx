import "lenis/dist/lenis.css";
import "./portfolio.css";
import { initializeTheme } from "./theme-preference";

export const metadata = {
  title: "Shailesh Das | Software & AI Engineer",
  description:
    "Shailesh Das is a senior software engineer at T-Mobile in Hyderabad. Explore his work on AI agents for web and mobile testing.",
  openGraph: {
    type: "website",
    title: "Shailesh Das | Software & AI Engineer",
    description: "Selected projects, engineering experience, and ways to get in touch.",
  },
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
