import type { Metadata } from "next";
import { InlineScript } from "@/components/inline-script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akhmar Rashid, full-stack developer in Johor",
  description:
    "Akhmar Rashid builds web and iOS software for small Malaysian businesses: QR ordering, online booking and savings tools. Information Systems Engineering student at UiTM.",
  openGraph: {
    title: "Akhmar Rashid, full-stack developer",
    description: "Web and iOS software for small Malaysian businesses.",
    type: "website",
  },
};

// Applies a saved theme before the first paint, so the page never flashes the wrong colours.
const applySavedTheme = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // applySavedTheme changes <html> before React starts, which React would otherwise warn about.
    <html lang="en" suppressHydrationWarning>
      <body>
        <InlineScript code={applySavedTheme} />
        {children}
      </body>
    </html>
  );
}
