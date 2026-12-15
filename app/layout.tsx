import type { Metadata } from "next";
import { Anek_Latin } from "next/font/google";
import { InlineScript } from "@/components/inline-script";
import "./globals.css";

// Served from this site, so visitors' browsers never contact Google.
const anek = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
});

export const metadata: Metadata = {
  title: "Akhmar Rashid, full-stack developer in Johor",
  description:
    "Akhmar Rashid is a full-stack developer and Information Systems Engineering student at UiTM, working in Laravel, Vue, FastAPI and SwiftUI. Open to part-time work, and to internships from July to September.",
  openGraph: {
    title: "Akhmar Rashid, full-stack developer",
    description: "Laravel, Vue, FastAPI and SwiftUI. Open to part-time work, and to internships from July to September.",
    type: "website",
  },
};

// Applies a saved theme before the first paint, so the page never flashes the wrong colours.
const applySavedTheme = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // applySavedTheme changes <html> before React starts, which React would otherwise warn about.
    <html lang="en" className={anek.variable} suppressHydrationWarning>
      <body>
        <InlineScript code={applySavedTheme} />
        {children}
      </body>
    </html>
  );
}
