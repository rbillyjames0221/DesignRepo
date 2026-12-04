import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "DesignRepo — The UI field guide", template: "%s · DesignRepo" },
  description: "An open-source, interactive design repository. Discover components, templates, UI/UX principles and copy code for React, HTML, Vue, Svelte, Node.js and Rust.",
  applicationName: "DesignRepo",
  keywords: ["design system", "shadcn", "UI components", "UI UX", "component library", "design patterns"],
  openGraph: {
    title: "DesignRepo — The UI field guide",
    description: "Explore well-crafted UI patterns, live previews and production-minded code.",
    type: "website"
  }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
