import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { profile } from "@/data/profile";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Newsreader({ variable: "--font-newsreader", subsets: ["latin"] });

// Visual direction under review: "minimal" | "terminal" | "editorial".
const THEME = process.env.NEXT_PUBLIC_THEME ?? "minimal";

const title = `${profile.name} · ${profile.role}`;
const description = `${profile.name} is a ${profile.role.toLowerCase()} in ${profile.location} building ${profile.building}. Projects, experience and contact.`;

const ogImage = { url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.role}` };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: SITE_URL }],
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title,
    description,
    locale: "en_SG",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

export const viewport: Viewport = {
  colorScheme: THEME === "terminal" ? "dark" : "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-SG"
      data-theme={THEME}
      className={`${sans.variable} ${mono.variable} ${serif.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
