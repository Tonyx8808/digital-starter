import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import GlobalFooter from "@/components/global-footer";

export const metadata: Metadata = {
  title: "DIGITAL STARTER | Città Lab",
  description:
    "Un percorso di alfabetizzazione digitale per ragazzi dagli 11 ai 14 anni. Connetti, apprendi, cresci nel futuro.",
  applicationName: "DIGITAL STARTER",
  keywords: [
    "Digital Starter",
    "Città Lab",
    "informatica",
    "alfabetizzazione digitale",
    "sicurezza online",
    "Microsoft Office",
    "intelligenza artificiale"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="it">
      <body>
        <Navbar />
        {children}
        <GlobalFooter />
      </body>
    </html>
  );
}
