import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Dakhinakali Furnitures & Electronics | Sarapur, Bhadrak",
  description:
    "Dakhinakali Furnitures & Electronics — premium furniture and electronics shop at Sarapur, Anandabazar, Bhadrak, Odisha. Sofas, beds, ACs, TVs, fridges & more. WhatsApp: 9853322220",
  keywords:
    "Dakhinakali furnitures, electronics Bhadrak, furniture shop Bhadrak, sofa AC refrigerator TV bed Bhadrak Odisha, Sarapur Anandabazar",
  openGraph: {
    title: "Dakhinakali Furnitures & Electronics — Bhadrak",
    description:
      "Premium furniture & electronics at Sarapur, Anandabazar, Bhadrak. WhatsApp us at 9853322220.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
