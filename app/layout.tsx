import type { Metadata } from "next";
import { Cookie, Montserrat } from "next/font/google";
import "./globals.css";

const script = Cookie({ variable: "--font-script", subsets: ["latin"], weight: "400" });
const sans = Montserrat({ variable: "--font-sans", subsets: ["latin"], weight: ["300", "400", "500", "600"] });

export const metadata: Metadata = {
  title: "Ubuntu Bali | Eco Yoga Retreat & Wellness Sanctuary, Canggu",
  description:
    "Eco yoga retreat and wellness sanctuary in Tibubeneng, Canggu. 7 wooden bungalows, open-air shalas and a community woven around yoga.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${script.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
