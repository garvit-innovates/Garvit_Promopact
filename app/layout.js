import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/common/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Poonam Industries | Precision Two-Wheeler Body Components",
    template: "%s | Poonam Industries",
  },
  description:
    "Poonam Industries (est. 1988 as Sagar Scooter Syndicate, Delhi) manufactures and exports precision injection-molded, PU-painted plastic body parts for two-wheelers.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${barlowCondensed.variable} dark`}
    >
      <body className="flex min-h-screen flex-col bg-[#0F1215] font-sans text-[#F5F7F9] antialiased">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
