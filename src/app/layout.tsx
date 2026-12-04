import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const police = Plus_Jakarta_Sans({
  variable: "--font-principale",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lyonnel Mboumba · Data Analyst / Data Engineer",
  description:
    "Portfolio de Lyonnel Mboumba, Data Analyst et Data Engineer : projets Power BI, pipelines de données, Databricks, SQL et Python.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${police.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
