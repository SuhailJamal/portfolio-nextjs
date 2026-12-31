/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import { siteConfig } from "./page";

export const metadata: Metadata = {
  metadataBase: new URL("https://suhailjamal-portfolio.vercel.app/"),
  title: {
    default: siteConfig.name,
    template: `%s - Software Engineer`,
  },
  description: siteConfig.description,
  keywords: [
    "Suhail Jamal",
    "Software Developer",
    "AI Engineer",
    "RAG",
    "LangChain",
    "LangGraph",
    "FastAPI",
    "Next.js",
    "TCS Research",
    "Full-Stack Developer",
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
  },

  authors: [
    {
      name: "Suhail Jamal",
      url: "https://github.com/SuhailJamal",
    },
  ],
  creator: "Suhail Jamal",

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Rubik:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <main
          className={cn(
            "flex relative break-words h-dvh min-h-screen items-center justify-between pt-14 pb-4 px-40 max-md:p-4 bg-white max-sm:pt-20"
          )}
        >
          {/* NAVBAR ->  */}
          <Navbar />
          {children}
        </main>
      </body>
    </html>
  );
}
