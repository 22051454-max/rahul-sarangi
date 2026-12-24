import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const interTight = localFont({
  src: "./fonts/inter-tight-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rahul Sarangi",
  description:
    "Rahul Sarangi: Emmy-nominated content creator, media leader, angel investor, and politician from East Singhbhum, Jharkhand.",
  openGraph: { title: "Rahul Sarangi", siteName: "Rahul Sarangi", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`} data-scroll-behavior="smooth">
      <body>
        {/* Scroll-reveal content starts hidden, so show it when JS is off */}
        <noscript>
          <style>{".rv{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
