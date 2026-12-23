import "./style.css";
import metas from "@/data/metaData";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Metadata } from "next";
import { Poppins, Righteous } from "next/font/google";

import { ActiveProvider } from "@/context/ActiveContext";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const righteous = Righteous({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-righteous",
  display: "swap",
});

const SITE_URL = "https://www.sarojpradhan.com.np";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: metas.user.name,
  title: metas.title,
  description: metas.description,
  keywords: metas.keywords,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: metas.title,
    description: metas.description,
    url: SITE_URL,
    siteName: metas.user.name,
    type: "website",
    images: [
      {
        url: metas.photoPath,
        alt: `${metas.user.name} - ${metas.user.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metas.title,
    description: metas.description,
    images: [metas.photoPath],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: metas.user.name,
      url: SITE_URL,
    },
    {
      "@type": "Person",
      name: metas.user.name,
      url: SITE_URL,
      jobTitle: metas.user.role,
      description: metas.description,
      image: `${SITE_URL}${metas.photoPath}`,
      sameAs: [
        "https://github.com/sarozpradhan64",
        "https://www.linkedin.com/in/saroj-pradhan-np/",
        "https://instagram.com/srz.prdhn",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${righteous.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ActiveProvider>{children}</ActiveProvider>
      </body>
      <GoogleAnalytics gaId={metas.google_analytics_id ?? ""} />
    </html>
  );
}
