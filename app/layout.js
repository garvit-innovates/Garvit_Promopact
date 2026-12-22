import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/common/ScrollProgress";

export const metadata = {
  title: {
    default: "Poonam Industries | Precision Two-Wheeler Body Components",
    template: "%s | Poonam Industries",
  },
  description:
    "Delivering precision-engineered two-wheeler body components through advanced injection molding, refined PU finishing, and dependable quality commitment. Originating in 1988, New Delhi.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="flex min-h-screen flex-col bg-[#07090D] font-sans text-[#F5F7FA] antialiased">
        <ScrollProgress />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
