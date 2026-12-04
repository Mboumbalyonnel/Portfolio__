import {
  listerCertifications,
  listerExperiences,
  listerFormations,
  type Certification,
  type Experience,
  type Formation,
} from "@/lib/parcours";
import {
  enregistrerCertification,
  enregistrerExperience,
  supprimerExperience,
  enregistrerFormation,
  supprimerCertification,
  supprimerFormation,
} from "../../actions-parcours";

function Champ({ nom, label, valeur, requis = false, type = "text" }: { nom: string; label: string; valeur?: string | number; requis?: boolean; type?: string }) {
  return (
    <label className="block">
      <span className="text-xs text-slate-400">{label}</span>
      <input name={nom} type={type} required={requis} defaultValue={valeur} className="champ mt-1" />
    </label>
  );
}

function Zone({ nom, label, valeur, aide }: { nom: string; label: string; valeur?: string; aide?: string }) {
  return (
    <label className="block">
      <span className="text-xs text-slate-400">{label}</span>
      <textarea name={nom} rows={4} defaultValue={valeur} placeholder={aide} className="champ mt-1" />
    </label>
  );
}

function LigneExperience({ e }: { e?: Experience }) {
  return (
    <div className="rounded-xl border border-white/10 p-4">
      <form action={enregistrerExperience} className="grid gap-3 sm:grid-cols-2">
        {e && <input type="hidden" name="id" value={e.id} />}
        <Champ nom="poste" label="Poste (FR) *" valeur={e?.poste} requis />
        <Champ nom="poste_en" label="Poste (EN)" valeur={e?.poste_en} />
        <Champ nom="entreprise" label="Entreprise / client" valeur={e?.entreprise} />
        <Champ nom="lieu" label="Lieu (ex. Tunis, À distance)" valeur={e?.lieu} />
        <div className="grid grid-cols-2 gap-3">
          <Champ nom="type" label="Type (FR) : Stage, Freelance..." valeur={e?.type} />
          <Champ nom="type_en" label="Type (EN)" valeur={e?.type_en} />
        </div>
        <div className="grid grid-cols-[1fr_1fr_80px] gap-3">
          <Champ nom="periode" label="Période (FR)" valeur={e?.periode} />
          <Champ nom="periode_en" label="Période (EN)" valeur={e?.periode_en} />
          <Champ nom="ordre" label="Ordre" type="number" valeur={e?.ordre ?? 0} />
        </div>
        <Zone nom="points" label="Réalisations (FR), une par ligne" valeur={e?.points} />
        <Zone nom="points_en" label="Réalisations (EN), une par ligne" valeur={e?.points_en} />
        <div className="sm:col-span-2">
          <Champ nom="outils" label="Outils (séparés par des virgules)" valeur={e?.outils} />
        </div>
        <div className="sm:col-span-2">
          <button className="bouton">{e ? "Enregistrer" : "Ajouter l'expérience"}</button>
        </div>
      </form>
      {e && (
        <form action={supprimerExperience} className="mt-2">
          <input type="hidden" name="id" value={e.id} />
          <button className="bouton-danger">Supprimer</button>
        </form>
      )}
    </div>
  );
}

function LigneFormation({ f }: { f?: Formation }) {
  return (
    <div className="rounded-xl border border-white/10 p-4">
      <form action={enregistrerFormation} className="grid gap-3 sm:grid-cols-2">
        {f && <input type="hidden" name="id" value={f.id} />}
        <Champ nom="diplome" label="Diplôme (FR) *" valeur={f?.diplome} requis />
        <Champ nom="diplome_en" label="Diplôme (EN)" valeur={f?.diplome_en} />
        <Champ nom="ecole" label="École" valeur={f?.ecole} />
        <div className="grid grid-cols-[1fr_1fr_80px] gap-3">
          <Champ nom="periode" label="Période (FR)" valeur={f?.periode} />
          <Champ nom="periode_en" label="Période (EN)" valeur={f?.periode_en} />
          <Champ nom="ordre" label="Ordre" type="number" valeur={f?.ordre ?? 0} />
        </div>
        <div className="sm:col-span-2">
          <button className="bouton">{f ? "Enregistrer" : "Ajouter la formation"}</button>
        </div>
      </form>
      {f && (
        <form action={supprimerFormation} className="mt-2">
          <input type="hidden" name="id" value={f.id} />
          <button className="bouton-danger">Supprimer</button>
        </form>
      )}
    </div>
  );
}

function LigneCertification({ c }: { c?: Certification }) {
  return (
    <div className="rounded-xl border border-white/10 p-4">
      <form action={enregistrerCertification} className="grid gap-3 sm:grid-cols-2">
        {c && <input type="hidden" name="id" value={c.id} />}
        <Champ nom="nom" label="Certification (FR) *" valeur={c?.nom} requis />
        <Champ nom="nom_en" label="Certification (EN)" valeur={c?.nom_en} />
        <Champ nom="organisme" label="Organisme" valeur={c?.organisme} />
        <div className="grid grid-cols-[1fr_1fr_80px] gap-3">
          <Champ nom="date" label="Date (FR)" valeur={c?.date} />
          <Champ nom="date_en" label="Date (EN)" valeur={c?.date_en} />
          <Champ nom="ordre" label="Ordre" type="number" valeur={c?.ordre ?? 0} />
        </div>
        <div className="sm:col-span-2">
          <button className="bouton">{c ? "Enregistrer" : "Ajouter la certification"}</button>
        </div>
      </form>
      {c && (
        <form action={supprimerCertification} className="mt-2">
          <input type="hidden" name="id" value={c.id} />
          <button className="bouton-danger">Supprimer</button>
        </form>
      )}
    </div>
  );
}

export default async function PageParcours() {
  const [experiences, formations, certifications] = await Promise.all([
    listerExperiences(),
    listerFormations(),
    listerCertifications(),
  ]);
  return (
    <div className="space-y-14">
      <p className="text-sm text-slate-400">
        Ordre : le plus petit nombre s&apos;affiche en premier. Si un champ anglais est vide, le texte français est utilisé.
      </p>

      <section className="space-y-4">
        <h1 className="text-2xl font-bold text-white">Expériences</h1>
        {experiences.map((e) => (
          <LigneExperience key={e.id} e={e} />
        ))}
        <h2 className="pt-4 font-semibold text-cyan-300">Ajouter une expérience</h2>
        <LigneExperience />
      </section>

      <section className="space-y-4">
        <h1 className="text-2xl font-bold text-white">Formation</h1>
        {formations.map((f) => (
          <LigneFormation key={f.id} f={f} />
        ))}
        <h2 className="pt-4 font-semibold text-cyan-300">Ajouter une formation</h2>
        <LigneFormation />
      </section>

      <section className="space-y-4">
        <h1 className="text-2xl font-bold text-white">Certifications</h1>
        {certifications.map((c) => (
          <LigneCertification key={c.id} c={c} />
        ))}
        <h2 className="pt-4 font-semibold text-cyan-300">Ajouter une certification</h2>
        <LigneCertification />
      </section>
    </div>
  );
}
