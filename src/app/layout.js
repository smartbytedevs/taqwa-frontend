import { Cormorant_Garamond, Jost } from "next/font/google";
import { BrandIntro } from "@/components/brand-intro";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "TAQWA",
    template: "%s | TAQWA",
  },
  description:
    "TAQWA — Timeless modest fashion. Premium abayas and elegant everyday wear for the modern woman.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.taqwactg.com"
  ),
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jost.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
        <BrandIntro />
      </body>
    </html>
  );
}
