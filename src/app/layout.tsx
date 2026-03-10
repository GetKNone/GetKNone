import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Ink and Aesthetics by Arti | Beauty Studio in Elko, NV",
    template: "%s | Ink and Aesthetics by Arti",
  },
  description:
    "Premium cosmetic tattooing and aesthetics services in Elko, Nevada. Microblading, lip blushing, lash services, facials, and more. 5-star rated beauty studio by Arti.",
  keywords: [
    "cosmetic tattooing",
    "microblading",
    "lip blushing",
    "lash extensions",
    "beauty studio",
    "Elko Nevada",
    "aesthetics",
    "facials",
    "permanent makeup",
  ],
  openGraph: {
    title: "Ink and Aesthetics by Arti",
    description: "Premium cosmetic tattooing and aesthetics services in Elko, Nevada.",
    type: "website",
    locale: "en_US",
    siteName: "Ink and Aesthetics by Arti",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen pt-16 md:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
