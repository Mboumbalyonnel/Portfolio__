import type { Metadata } from "next";
import Portfolio from "@/components/Portfolio";
import { TEXTES } from "@/lib/profil";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: TEXTES.en.metaTitre,
  description: TEXTES.en.metaDescription,
  alternates: { languages: { fr: "/", en: "/en" } },
};

export default function Home() {
  return <Portfolio langue="en" />;
}
