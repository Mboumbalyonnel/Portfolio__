import { notFound } from "next/navigation";
import { lireProjet } from "@/lib/projets";
import FormulaireProjet from "../../FormulaireProjet";

export default async function ModifierProjet({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const projet = await lireProjet(Number(id));
  if (!projet) notFound();
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold text-white">Modifier : {projet.titre}</h1>
      <FormulaireProjet projet={projet} />
    </>
  );
}
