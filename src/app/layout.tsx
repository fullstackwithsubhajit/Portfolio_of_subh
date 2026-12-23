import type { Metadata, Viewport } from "next";
import { Pixelify_Sans, DM_Sans, JetBrains_Mono } from "next/font/google";
import PixelCursor from "@/components/PixelCursor";
import "./globals.css";

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixelify-sans",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Subhajit Paramanik — Full-Stack Developer & Builder",
  description:
    "Portfolio of Subhajit Paramanik, B.Tech CSE student at Netaji Subhash Engineering College, Kolkata. Next.js, Tailwind CSS, Node.js, Express.js, MongoDB, Firebase, Clerk, C++, and IoT builds.",
  authors: [{ name: "Subhajit Paramanik" }],
  openGraph: {
    title: "Subhajit Paramanik — Full-Stack Developer & Builder",
    description:
      "Full-stack web builds, Node.js/Express backends, MongoDB & Firebase databases, Clerk auth, C++, and IoT projects from Kolkata.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0d12",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pixelifySans.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#0b0d12] text-[#f1f5f9] antialiased">
        {children}
        <PixelCursor />
      </body>
    </html>
  );
}
