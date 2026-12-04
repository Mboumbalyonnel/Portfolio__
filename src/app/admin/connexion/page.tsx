"use client";

import { useActionState } from "react";
import { seConnecter } from "../actions";

export default function Connexion() {
  const [etat, action, enCours] = useActionState(seConnecter, undefined);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#071631] px-5">
      <form action={action} className="w-full max-w-sm space-y-5 rounded-2xl border border-white/10 bg-white/[0.04] p-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Espace admin</h1>
          <p className="mt-1 text-sm text-slate-400">Portfolio de Lyonnel Mboumba</p>
        </div>
        <label className="block">
          <span className="text-sm text-slate-300">Mot de passe</span>
          <input
            type="password"
            name="motDePasse"
            required
            autoFocus
            autoComplete="current-password"
            className="champ mt-1"
          />
        </label>
        {etat?.erreur && <p className="text-sm text-red-300">{etat.erreur}</p>}
        <button disabled={enCours} className="bouton w-full">
          {enCours ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </main>
  );
}
