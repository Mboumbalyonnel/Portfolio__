"use client";

import { useActionState } from "react";
import { LOGOS_INTEGRES, LogoOutil } from "@/components/logos";
import type { Outil } from "@/lib/parcours";
import { enregistrerOutil, supprimerOutil } from "../../actions-outils";

export default function FormulaireOutil({ outil }: { outil?: Outil }) {
  const [etat, action, enCours] = useActionState(enregistrerOutil, undefined);

  return (
    <div className="rounded-xl border border-white/10 p-4">
      <form action={action} className="flex flex-wrap items-end gap-3">
        {outil && <input type="hidden" name="id" value={outil.id} />}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#f6f5f1] p-2.5">
          {outil ? <LogoOutil logo={outil.logo} nom={outil.nom} className="h-full w-full" /> : <span className="text-xs text-slate-500">Logo</span>}
        </div>
        <label className="block min-w-40 flex-1">
          <span className="text-xs text-slate-400">Nom (affiché au survol) *</span>
          <input name="nom" required defaultValue={outil?.nom} className="champ mt-1" />
        </label>
        <label className="block w-20">
          <span className="text-xs text-slate-400">Ordre</span>
          <input name="ordre" type="number" defaultValue={outil?.ordre ?? 0} className="champ mt-1" />
        </label>
        <label className="block">
          <span className="text-xs text-slate-400">{outil ? "Changer le logo (SVG, PNG)" : "Logo (SVG, PNG)"}</span>
          <input name="logo" type="file" accept="image/svg+xml,image/png,image/webp,image/jpeg" className="mt-1 block text-sm" />
        </label>
        <label className="block">
          <span className="text-xs text-slate-400">ou logo intégré</span>
          <select name="integre" defaultValue="" className="champ mt-1">
            <option value="">—</option>
            {Object.entries(LOGOS_INTEGRES).map(([cle, { nom }]) => (
              <option key={cle} value={cle}>
                {nom}
              </option>
            ))}
          </select>
        </label>
        <button disabled={enCours} className="bouton">
          {enCours ? "..." : outil ? "Enregistrer" : "Ajouter"}
        </button>
      </form>
      {outil && (
        <form action={supprimerOutil} className="mt-2">
          <input type="hidden" name="id" value={outil.id} />
          <button className="bouton-danger">Supprimer</button>
        </form>
      )}
      {etat?.erreur && <p className="mt-2 text-sm text-red-300">{etat.erreur}</p>}
    </div>
  );
}
