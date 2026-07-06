import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://hubvideo.online";

export const metadata: Metadata = {
  title: "HubVideo — Watch the Full Video | Stream Trending Videos Online",
  description:
    "Watch the full video on HubVideo. Stream trending videos in HD with no interruptions. Join millions of viewers and discover the best video content online.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "HubVideo — Watch the Full Video",
    description:
      "Stream trending videos in HD quality with no interruptions. Continue watching on HubVideo.",
    url: SITE_URL,
    siteName: "HubVideo",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "HubVideo — Watch the Full Video",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

function JsonLd() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "HubVideo",
      url: SITE_URL,
      description:
        "Stream trending videos in HD quality with no interruptions.",
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "HubVideo",
      url: SITE_URL,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        url: `${SITE_URL}/contact`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "HubVideo — Watch the Full Video",
      description:
        "Watch the full video on HubVideo. Stream trending videos in HD with no interruptions.",
      url: SITE_URL,
      isPartOf: {
        "@type": "WebSite",
        name: "HubVideo",
        url: SITE_URL,
      },
      image: `${SITE_URL}/og-image.jpg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
      ],
    },
  ];

  return (
    <>
      {structuredData.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <JsonLd />
        <meta name="theme-color" content="#000000" />
      </head>
      <body
        className={`${geistSans.variable} font-sans antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}