import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PrudentBit Patient Management | Healthcare Dashboard",
  description: "A modern patient management system built with Next.js, TypeScript, and TailwindCSS. Manage patient records efficiently with advanced search, filtering, and sorting capabilities.",
  keywords: ["patient management", "healthcare", "dashboard", "Next.js", "TypeScript", "TailwindCSS"],
  authors: [{ name: "PrudentBit", url: "https://prudentbit.com" }],
  openGraph: {
    title: "PrudentBit Patient Management",
    description: "Modern patient management dashboard for healthcare professionals",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3B82F6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased bg-gray-50 text-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}
