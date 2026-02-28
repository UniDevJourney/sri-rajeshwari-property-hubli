import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Javali Construction | Premium Building Solutions",
  description:
    "Professional construction and engineering consultancy services. Delivering excellence in residential, commercial, and infrastructure projects.",
  openGraph: {
    title: "Javali Construction | Premium Building Solutions",
    description:
      "Professional construction and engineering consultancy services.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "https://cdn.jsdelivr.net/gh/lucide-icons/lucide/icons/home.svg",
        media: "(prefers-color-scheme: light)",
        type: "image/svg+xml",
      },
      {
        url: "https://cdn.jsdelivr.net/gh/lucide-icons/lucide/icons/building-2.svg",
        media: "(prefers-color-scheme: dark)",
        type: "image/svg+xml",
      },
      {
        url: "https://cdn.jsdelivr.net/gh/lucide-icons/lucide/icons/key-round.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "https://cdn-icons-png.flaticon.com/512/69/69524.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
