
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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),

  title: {
    default: "AI SaaS Dashboard",
    template: "%s | AI SaaS Dashboard",
  },

  description:
    "An AI-powered SaaS dashboard to manage students, track courses, analyze performance, and get intelligent study assistance.",

  applicationName: "AI SaaS Dashboard",

  keywords: [
    "AI SaaS Dashboard",
    "Student Management",
    "AI Study Assistant",
    "Next.js Dashboard",
    "Course Management",
    "Student Analytics",
  ],

  authors: [
    {
      name: "AI SaaS Dashboard",
    },
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "AI SaaS Dashboard",
    description:
      "Manage students, track courses, view analytics, and get AI-powered study assistance.",
    siteName: "AI SaaS Dashboard",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "AI SaaS Dashboard",
    description:
      "An intelligent dashboard powered by AI.",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
