import localFont from "next/font/local";
import { BrandIntro } from "@/components/brand-intro";
import { SITE_URL, absoluteUrl } from "@/lib/seo";
import "./globals.css";

// Self-hosted variable fonts (woff2 committed under src/app/fonts/). No
// build-time fetch from fonts.googleapis.com, so the production build is
// immune to the Turbopack `next/font/google` resolution regression and to
// Google Fonts being unreachable during deployment.
const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  variable: "--font-cormorant",
  display: "swap",
});

const jost = localFont({
  src: "./fonts/jost-latin.woff2",
  variable: "--font-jost",
  display: "swap",
});

/**
 * Runs synchronously in <head>, BEFORE the body is parsed, so the intro sheet
 * can be hidden before the first paint whenever it should not appear:
 * - the session already saw the intro (`taqwa-brand-intro-seen`),
 * - the route is excluded from the intro (admin, dashboard, auth).
 *
 * sessionStorage logic stays client-side; nothing here is read on the server.
 */
const BRAND_INTRO_GUARD = `(function(){try{if(window.sessionStorage.getItem("taqwa-brand-intro-seen")==="1"){document.documentElement.classList.add("taqwa-intro-seen");return}var p=window.location.pathname;var e=["/admin","/dashboard","/login","/register"];for(var i=0;i<e.length;i++){if(p===e[i]||p.indexOf(e[i])===0){document.documentElement.classList.add("taqwa-intro-seen");return}}}catch(err){}})();`;

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || SITE_URL),
  applicationName: "TAQWA",
  title: {
    default: "TAQWA — Timeless Modest Fashion",
    template: "%s | TAQWA",
  },
  description:
    "TAQWA — Timeless modest fashion. Premium abayas and elegant everyday wear for the modern woman.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "TAQWA",
    locale: "en_US",
    url: absoluteUrl("/"),
    title: "TAQWA — Timeless Modest Fashion",
    description:
      "TAQWA — Timeless modest fashion. Premium abayas and elegant everyday wear for the modern woman.",
    images: [
      {
        url: absoluteUrl("/bg.jpg"),
        width: 1376,
        height: 768,
        alt: "TAQWA modest fashion",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TAQWA — Timeless Modest Fashion",
    description:
      "TAQWA — Timeless modest fashion. Premium abayas and elegant everyday wear for the modern woman.",
    images: [absoluteUrl("/bg.jpg")],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jost.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BRAND_INTRO_GUARD }} />
      </head>
      <body className="flex min-h-full flex-col">
        <BrandIntro />
        {children}
      </body>
    </html>
  );
}
