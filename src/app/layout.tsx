import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kimeli.vercel.app"),
  title: "Brian Kimeli - Software Engineer",
  description:
    "Software Engineer at BURN building full-stack web, mobile, and connected products.",
  openGraph: {
    title: "Brian Kimeli - Software Engineer",
    description:
      "Software Engineer at BURN building full-stack web, mobile, and connected products.",
    url: "https://kimeli.vercel.app",
    siteName: "Brian Kimeli",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Brian Kimeli - Software Engineer",
    description:
      "Software Engineer at BURN building full-stack web, mobile, and connected products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-gray-950 text-white font-sans antialiased selection:bg-blue-500/30 selection:text-blue-200`}
      >
        {children}
      </body>
    </html>
  );
}
