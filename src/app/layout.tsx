import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PriceHunt — сравнивай цены",
  description: "Находи выгодные предложения в магазинах своего города."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
