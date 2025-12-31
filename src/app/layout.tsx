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
  title: "Agentic Hello",
  description:
    "A conversational landing page that greets visitors and adapts to the story they share.",
  openGraph: {
    title: "Agentic Hello",
    description:
      "A conversational landing page that greets visitors and adapts to the story they share.",
    url: "https://agentic-4ed02e82.vercel.app",
    siteName: "Agentic Hello",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Hello",
    description:
      "A conversational landing page that greets visitors and adapts to the story they share.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
