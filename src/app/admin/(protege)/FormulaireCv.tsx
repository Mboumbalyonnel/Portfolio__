"use client";

import { useActionState } from "react";
import { remplacerCv } from "../actions";

export default function FormulaireCv() {
  const [etat, action, enCours] = useActionState(remplacerCv, undefined);
  return (
    <form action={action} className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 p-4">
      <input type="file" name="cv" accept="application/pdf" required className="text-sm" />
      <button disabled={enCours} className="bouton">
        {enCours ? "Envoi..." : "Remplacer le CV"}
      </button>
      {etat?.erreur && <p className="w-full text-sm text-red-300">{etat.erreur}</p>}
      {etat?.ok && <p className="w-full text-sm text-emerald-300">{etat.ok}</p>}
    </form>
  );
}
