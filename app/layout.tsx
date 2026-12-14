import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Motifsa Mobilya | Yaşam Alanınıza Değer Katan Tasarımlar",
  description: "Motifsa Mobilya — koltuk takımları, köşe takımları ve yatak setlerinde zamansız tasarımlar. Aksaray'da yaklaşık 30 yıllık üretim deneyimi.",
  openGraph: { title: "Motifsa Mobilya", description: "Yaşam alanınıza değer katan tasarımlar.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
