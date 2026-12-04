"use client";

import { useActionState, useState } from "react";
import type { Projet } from "@/lib/projets";
import { enregistrerProjet } from "../actions";

export default function FormulaireProjet({ projet }: { projet?: Projet }) {
  const [etat, action, enCours] = useActionState(enregistrerProjet, undefined);
  const [apercus, setApercus] = useState<string[]>([]);

  return (
    <form action={action} className="space-y-5">
      {projet && <input type="hidden" name="id" value={projet.id} />}

      <label className="block">
        <span className="text-sm text-slate-300">Titre *</span>
        <input name="titre" required defaultValue={projet?.titre} className="champ mt-1" />
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm text-slate-300">Catégorie *</span>
          <select name="categorie" defaultValue={projet?.categorie ?? "bi"} className="champ mt-1">
            <option value="bi">Data Analyst / BI</option>
            <option value="engineering">Data Engineering</option>
          </select>
        </label>
        <label className="block">
          <span className="text-sm text-slate-300">Ordre d&apos;affichage (petit = en premier)</span>
          <input name="ordre" type="number" defaultValue={projet?.ordre ?? 0} className="champ mt-1" />
        </label>
      </div>

      <label className="block">
        <span className="text-sm text-slate-300">Description</span>
        <textarea name="description" rows={5} defaultValue={projet?.description} className="champ mt-1" />
      </label>

      <fieldset className="space-y-4 rounded-xl border border-white/10 p-4">
        <legend className="px-2 text-sm text-cyan-300">Version anglaise (facultatif : sinon le français est affiché)</legend>
        <label className="block">
          <span className="text-sm text-slate-300">Title (EN)</span>
          <input name="titre_en" defaultValue={projet?.titre_en} className="champ mt-1" />
        </label>
        <label className="block">
          <span className="text-sm text-slate-300">Description (EN)</span>
          <textarea name="description_en" rows={4} defaultValue={projet?.description_en} className="champ mt-1" />
        </label>
      </fieldset>

      <label className="block">
        <span className="text-sm text-slate-300">Technologies (séparées par des virgules)</span>
        <input
          name="technologies"
          placeholder="Power BI, DAX, SQL"
          defaultValue={projet?.technologies.join(", ")}
          className="champ mt-1"
        />
      </label>

      <label className="block">
        <span className="text-sm text-slate-300">Lien GitHub (bouton « Voir plus »)</span>
        <input
          name="github_url"
          type="url"
          placeholder="https://github.com/Mboumbalyonnel/..."
          defaultValue={projet?.github_url}
          className="champ mt-1"
        />
      </label>

      {projet && projet.images.length > 0 && (
        <fieldset>
          <legend className="text-sm text-slate-300">Images actuelles (cocher pour supprimer)</legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {projet.images.map((cle) => (
              <label key={cle} className="relative block cursor-pointer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/fichiers/${cle}`} alt="" className="h-24 w-36 rounded-lg object-cover" />
                <span className="absolute left-1 top-1 flex items-center gap-1 rounded bg-black/70 px-2 py-0.5 text-xs">
                  <input type="checkbox" name="supprimer_image" value={cle} /> Supprimer
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <label className="block">
        <span className="text-sm text-slate-300">Ajouter des images (PNG, JPG, WebP ; 8 Mo max chacune)</span>
        <input
          name="images"
          type="file"
          accept="image/*"
          multiple
          className="mt-1 block text-sm"
          onChange={(e) => setApercus(Array.from(e.target.files ?? []).map((f) => URL.createObjectURL(f)))}
        />
      </label>
      {apercus.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {apercus.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" className="h-24 w-36 rounded-lg object-cover ring-2 ring-cyan-300/50" />
          ))}
        </div>
      )}

      {etat?.erreur && <p className="text-sm text-red-300">{etat.erreur}</p>}
      <div className="flex gap-3">
        <button disabled={enCours} className="bouton">
          {enCours ? "Enregistrement..." : "Enregistrer"}
        </button>
        <a href="/admin" className="bouton-secondaire">
          Annuler
        </a>
      </div>
    </form>
  );
}
