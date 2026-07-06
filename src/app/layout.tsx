import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://hubvideo.com";

export const metadata: Metadata = {
  title: "HubVideo — Watch the Full Video",
  description:
    "Continue to watch this video on HubVideo. Stream trending videos in full HD quality with no interruptions. Join millions of viewers on HubVideo.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "HubVideo — Watch the Full Video",
    description:
      "Continue to watch this video on HubVideo. Stream trending videos in full HD quality with no interruptions.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} font-sans antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}