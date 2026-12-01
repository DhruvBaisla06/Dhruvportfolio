import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { ScrollProgressAndCursor } from "@/components/ui/ScrollProgressAndCursor";
import { PROFILE } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dhruv.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dhruv | Full Stack Developer & AI Engineer",
    template: "%s | Dhruv Portfolio",
  },
  description:
    "3D Interactive Developer Portfolio of Dhruv — Full Stack Developer & AI Engineer. Building intelligent digital products with Next.js, TypeScript, Flutter, Cloudflare Workers, and Generative AI.",
  keywords: [
    "Dhruv",
    "Dhruv Baisla",
    "Full Stack Developer",
    "AI Engineer",
    "Next.js Portfolio",
    "Three.js Developer Portfolio",
    "Generative AI",
    "Cloudflare Workers",
    "Flutter Developer",
  ],
  authors: [{ name: "Dhruv", url: PROFILE.github }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Dhruv | Full Stack Developer & AI Engineer",
    description:
      "Engineering the Future with Code & AI. Explore Dhruv's 3D interactive developer portfolio, AI projects, and engineering experience.",
    siteName: "Dhruv Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhruv | Full Stack Developer & AI Engineer",
    description:
      "Building intelligent digital products through software engineering, artificial intelligence, and innovation.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.title,
    email: PROFILE.email,
    url: siteUrl,
    sameAs: [PROFILE.github, PROFILE.linkedin],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.education.university,
    },
  };

  return (
    <html
      lang="en"
      className="dark h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,900&family=Geist+Mono:wght@400;500;700&family=Geist:wght@400;500;600&family=JetBrains+Mono:wght@500;700&family=Newsreader:ital,opsz,wght@0,6..72,300..500;1,6..72,300..500&family=Silkscreen:wght@400&family=Sora:wght@500;600&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <ScrollProgressAndCursor />
          <div className="relative z-10 min-h-full flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
