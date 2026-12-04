import type { Metadata } from "next";
import Portfolio from "@/components/Portfolio";
import { TEXTES } from "@/lib/profil";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: TEXTES.fr.metaTitre,
  description: TEXTES.fr.metaDescription,
  alternates: { languages: { en: "/en", fr: "/" } },
};

export default function Accueil() {
  return <Portfolio langue="fr" />;
}
