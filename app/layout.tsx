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
    "Full-stack developer in Johor, certified in security and networking. Web apps in Laravel and Vue, iPhone apps in SwiftUI. Open to part-time work and new projects.",
  openGraph: {
    title: "Akhmar Rashid, full-stack developer",
    description: "I build apps, and I think about who might break in.",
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
