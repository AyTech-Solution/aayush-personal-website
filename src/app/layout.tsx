
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aayush Kumawat | Personal Portfolio",
    template: "%s | Aayush Kumawat",
  },

  description:
    "Official personal website of Aayush Kumawat — Computer Science student, entrepreneur and technology enthusiast. Explore projects, ventures and professional journey.",

  keywords: [
    "Aayush Kumawat",
    "Aayush Kumawat Portfolio",
    "Computer Science Student",
    "Web Development",
    "Technology",
    "AyTech Solution",
    "CS with Aayush",
  ],

  authors: [{ name: "Aayush Kumawat" }],

  creator: "Aayush Kumawat",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Aayush Kumawat | Personal Portfolio",
    description:
      "Explore the projects, journey and initiatives of Aayush Kumawat.",
    type: "website",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "Aayush Kumawat | Personal Portfolio",
    description:
      "Computer Science Student, Entrepreneur and Technology Enthusiast.",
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
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
