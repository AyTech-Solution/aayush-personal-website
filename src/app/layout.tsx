
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const siteUrl = "https://aayushkumawat.pages.dev";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Aayush Kumawat",
      alternateName: [
        "Aayush",
        "Aayush Kumawat Portfolio",
      ],
      url: `${siteUrl}/`,
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Aayush Kumawat",
      url: `${siteUrl}/`,
      image: `${siteUrl}/images/profile.jpg`,
      description:
        "Computer Science student, entrepreneur and technology enthusiast.",
      jobTitle: "Computer Science Student",
      affiliation: {
        "@type": "EducationalOrganization",
        name: "Government Polytechnic College, Jodhpur",
      },
      knowsAbout: [
        "Computer Science",
        "Web Development",
        "Technology",
        "Programming",
        "Artificial Intelligence",
      ],
      sameAs: [
        "https://www.linkedin.com/in/aayush-kumawat",
        "https://github.com/aytech_solution",
      ],
      mainEntityOfPage: {
        "@id": `${siteUrl}/#website`,
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Aayush Kumawat | Personal Portfolio",
    template: "%s | Aayush Kumawat",
  },

  description:
    "Official personal website of Aayush Kumawat — Computer Science student, entrepreneur and technology enthusiast. Explore projects, ventures, education and professional journey.",

  keywords: [
    "Aayush Kumawat",
    "Aayush Kumawat Portfolio",
    "Aayush Kumawat Jodhpur",
    "Computer Science Student",
    "Web Developer",
    "Technology Enthusiast",
    "AyTech Solution",
    "CS with Aayush",
  ],

  authors: [{ name: "Aayush Kumawat" }],
  creator: "Aayush Kumawat",
  publisher: "Aayush Kumawat",

  verification: {
    google: "M1zz5PEFo8cLsBdpT7Qif7G2uZEVHKlh2zp8a95l9sA",
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "Aayush Kumawat | Personal Portfolio",
    description:
      "Explore the projects, education, ventures and professional journey of Aayush Kumawat.",
    url: siteUrl,
    siteName: "Aayush Kumawat",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Aayush Kumawat",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Aayush Kumawat | Personal Portfolio",
    description:
      "Computer Science Student, Entrepreneur and Technology Enthusiast.",
    images: ["/images/profile.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#090f1d" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
