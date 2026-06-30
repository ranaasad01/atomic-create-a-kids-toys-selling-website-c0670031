import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ToyVille — Where Play Comes Alive",
  description:
    "Discover safe, fun, and educational toys for kids of all ages. Shop the best toys for toddlers, preschoolers, and big kids at ToyVille.",
  keywords: "kids toys, educational toys, children gifts, toy store, safe toys",
  openGraph: {
    title: "ToyVille — Where Play Comes Alive",
    description: "Safe, fun, and educational toys for every age.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="font-nunito bg-amber-50 text-gray-800 antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}