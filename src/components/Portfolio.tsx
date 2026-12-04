import Image from "next/image";
import CarteProjet from "@/components/CarteProjet";
import {
  LogoOutil,
  IconeFleche,
  IconeMail,
  IconeTelechargement,
  LogoGithub,
  LogoLinkedin,
} from "@/components/logos";
import { CONTACT, TEXTES, type Langue } from "@/lib/profil";
import {
  lignes,
  listerCertifications,
  listerCompetences,
  listerExperiences,
  listerFormations,
  listerOutils,
  virgules,
} from "@/lib/parcours";
import { listerProjets, urlFichier, type Projet } from "@/lib/projets";

function Reseaux({ sombre = false }: { sombre?: boolean }) {
  const liens = [
    { href: CONTACT.linkedin, label: "LinkedIn", Icone: LogoLinkedin },
    { href: CONTACT.github, label: "GitHub", Icone: LogoGithub },
    { href: `mailto:${CONTACT.email}`, label: "E-mail", Icone: IconeMail },
  ];
  return (
    <div className="flex items-center gap-2.5">
      {liens.map(({ href, label, Icone }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={`flex h-10 w-10 items-center justify-center rounded-lg border transition ${
            sombre
              ? "border-white/20 text-white hover:border-white hover:bg-white hover:text-encre"
              : "border-filet bg-white text-encre hover:border-accent hover:text-accent"
          }`}
        >
          <Icone className="h-[18px] w-[18px]" />
        </a>
      ))}
    </div>
  );
}

function EnTeteSection({ numero, sur, titre }: { numero: string; sur: string; titre: string }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6 border-b border-filet pb-5">
      <div>
        <p className="text-sm font-semibold text-accent">
          {numero} <span className="text-gris">/ {sur}</span>
        </p>
        <h2 className="mt-2 text-3xl font-bold text-encre sm:text-4xl">{titre}</h2>
      </div>
    </div>
  );
}

/** Courbe de données décorative (motif du site) */
function Courbe({ className }: { className?: string }) {
  const points = "0,120 80,105 160,112 240,80 320,88 400,55 480,64 560,30 640,38 720,12";
  return (
    <svg viewBox="0 0 720 140" preserveAspectRatio="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="aire" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f4fd1" stopOpacity="0.14" />
          <stop offset="1" stopColor="#1f4fd1" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={`${points} 720,140 0,140`} fill="url(#aire)" />
      <polyline points={points} fill="none" stroke="#1f4fd1" strokeWidth="2" strokeOpacity="0.55" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function GroupeProjets({
  titre,
  projets,
  langue,
}: {
  titre: string;
  projets: Projet[];
  langue: Langue;
}) {
  const t = TEXTES[langue];
  return (
    <div className="mb-16 last:mb-0">
      <div className="mb-6 flex items-baseline gap-3">
        <h3 className="text-xl font-bold text-encre">{titre}</h3>
        <span className="text-sm text-gris">{t.projet(projets.length)}</span>
      </div>
      {projets.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-filet bg-white/60 p-8 text-center text-gris">{t.aucunProjet}</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projets.map((p) => (
            <CarteProjet
              key={p.id}
              titre={(langue === "en" && p.titre_en) || p.titre}
              description={(langue === "en" && p.description_en) || p.description}
              technologies={p.technologies}
              githubUrl={p.github_url}
              images={p.images.map(urlFichier)}
              libelles={{ details: t.details, voirPlus: t.voirPlus, fermer: t.fermer, precedente: t.precedente, suivante: t.suivante }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default async function Portfolio({ langue }: { langue: Langue }) {
  const t = TEXTES[langue];
  const [projets, experiences, formations, certifications, outils, competences] = await Promise.all([
    listerProjets(),
    listerExperiences(),
    listerFormations(),
    listerCertifications(),
    listerOutils(),
    listerCompetences(),
  ]);
  const en = langue === "en";
  const bi = projets.filter((p) => p.categorie === "bi");
  const engineering = projets.filter((p) => p.categorie === "engineering");
  const racine = langue === "en" ? "/en" : "/";
  const liensNav = [
    ["#projets", t.nav.projets],
    ["#parcours", t.nav.experience],
    ["#competences", t.nav.competences],
    ["#contact", t.nav.contact],
  ];

  return (
    <div lang={langue} className="min-h-screen bg-fond text-encre">
      {/* Navigation */}
      <header className="sticky top-0 z-30 border-b border-filet bg-fond/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5">
          <a href={racine} className="min-w-0 leading-tight">
            <span className="block truncate font-bold text-encre">{CONTACT.nom}</span>
            <span className="hidden truncate text-xs text-gris min-[420px]:block">{t.role}</span>
          </a>
          <ul className="hidden gap-7 text-sm font-medium md:flex">
            {liensNav.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-gris transition hover:text-encre">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={t.autreLangue.href}
              title={t.autreLangue.label}
              className="flex h-10 items-center rounded-lg border border-filet bg-white px-3 text-sm font-semibold text-encre transition hover:border-accent hover:text-accent"
            >
              {t.autreLangue.code}
            </a>
            <a
              href="/cv"
              target="_blank"
              className="flex h-10 items-center rounded-lg bg-encre px-4 text-sm font-semibold text-white transition hover:bg-accent"
            >
              {t.nav.cv}
            </a>
            {/* Menu mobile, sans JavaScript */}
            <details className="group relative md:hidden">
              <summary
                aria-label={t.menu}
                className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-filet bg-white text-encre [&::-webkit-details-marker]:hidden"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 group-open:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
                <svg viewBox="0 0 24 24" className="hidden h-5 w-5 group-open:block" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </summary>
              <ul className="absolute right-0 top-12 w-56 overflow-hidden rounded-xl border border-filet bg-white py-2 shadow-[0_18px_40px_-12px_rgba(14,23,38,0.3)]">
                {liensNav.map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="block px-4 py-3 font-medium text-encre active:bg-fond">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </nav>
      </header>

      {/* Accueil */}
      <section className="relative overflow-hidden border-b border-filet">
        <div className="trame-points absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <Courbe className="absolute inset-x-0 bottom-0 h-24 w-full sm:h-40" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-10 sm:gap-14 sm:pt-16 md:grid-cols-[1.35fr_1fr] md:pb-36 md:pt-24">
          {/* Photo : au-dessus du texte sur mobile */}
          <div className="relative mx-auto w-44 sm:w-72 md:order-2 md:w-80">
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl bg-accent sm:-bottom-4 sm:-right-4" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-filet bg-encre">
              <Image src="/photo-lyonnel.png" alt={CONTACT.nom} fill priority className="object-cover" sizes="(max-width: 640px) 176px, 320px" />
            </div>
          </div>

          <div className="text-center md:order-1 md:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border border-filet bg-white px-3.5 py-1.5 text-sm font-semibold text-encre">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {t.role}
            </p>
            <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.12] text-encre sm:mt-6 sm:text-5xl lg:text-[3.6rem]">
              {t.accroche}
            </h1>
            <p className="mt-5 text-lg font-semibold text-encre sm:mt-6">{CONTACT.nom}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:justify-start sm:justify-center">
              <a
                href="#projets"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3.5 font-semibold text-white shadow-[0_10px_24px_-10px_rgba(31,79,209,0.7)] transition hover:bg-encre"
              >
                {t.boutonProjets} <IconeFleche className="h-5 w-5" />
              </a>
              <a
                href="/cv"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-filet bg-white px-5 py-3.5 font-semibold text-encre transition hover:border-encre"
              >
                <IconeTelechargement className="h-5 w-5" /> {t.boutonCv}
              </a>
            </div>
            <div className="mt-8 flex justify-center md:justify-start">
              <Reseaux />
            </div>
          </div>
        </div>
      </section>

      {/* Compétences : logos et quelques compétences écrites */}
      <section id="competences" className="scroll-mt-20 border-b border-filet bg-white">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:py-12">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <p className="text-sm font-semibold text-gris">{t.titreCompetences}</p>
            <ul className="grid grid-cols-6 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-5">
              {outils.map(({ id, nom, logo }) => (
                <li
                  key={id}
                  title={nom}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-filet bg-fond p-2.5 transition hover:-translate-y-1 hover:border-accent sm:h-16 sm:w-16 sm:p-3.5"
                >
                  <LogoOutil logo={logo} nom={nom} className="h-full w-full" />
                  <span className="sr-only">{nom}</span>
                </li>
              ))}
            </ul>
          </div>
          {competences.length > 0 && (
            <ul className="mx-auto mt-9 max-w-4xl gap-x-14 border-t border-filet pt-6 sm:columns-2">
              {competences.map((c) => (
                <li key={c.id} className="flex break-inside-avoid items-center gap-3 border-b border-filet/70 py-3 text-[15px] text-encre">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {(en && c.nom_en) || c.nom}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5">
        {/* Projets : Data Analyst / BI en premier */}
        <section id="projets" className="scroll-mt-20 py-16 sm:py-24">
          <EnTeteSection numero="01" sur={t.sectionProjets} titre={t.titreProjets} />
          <GroupeProjets titre={t.groupeBi} projets={bi} langue={langue} />
          <GroupeProjets titre={t.groupeEngineering} projets={engineering} langue={langue} />
        </section>

        {/* Parcours */}
        <section id="parcours" className="scroll-mt-20 py-16 sm:py-24">
          <EnTeteSection numero="02" sur={t.sectionParcours} titre={t.titreParcours} />
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="mb-6 text-sm font-semibold text-gris">{t.experiences}</h3>
              <ol className="space-y-5">
                {experiences.map((e) => {
                  const points = lignes((en && e.points_en) || e.points);
                  const outilsExp = virgules(e.outils);
                  const details = [e.lieu, (en && e.type_en) || e.type].filter(Boolean);
                  return (
                    <li key={e.id} className="rounded-2xl border border-filet bg-white p-5 sm:p-6">
                      <div className="flex flex-col-reverse items-start gap-2 sm:flex-row sm:justify-between">
                        <div>
                          <h4 className="text-lg font-bold text-encre">{(en && e.poste_en) || e.poste}</h4>
                          <p className="text-sm text-gris">
                            {e.entreprise && <span className="font-semibold text-accent">{e.entreprise}</span>}
                            {e.entreprise && details.length > 0 && " · "}
                            {details.join(" · ")}
                          </p>
                        </div>
                        {(e.periode || e.periode_en) && (
                          <span className="rounded-md bg-fond px-2.5 py-1 text-xs font-semibold text-gris">
                            {(en && e.periode_en) || e.periode}
                          </span>
                        )}
                      </div>
                      {points.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-sm text-gris">
                          {points.map((p) => (
                            <li key={p} className="flex gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      )}
                      {outilsExp.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {outilsExp.map((o) => (
                            <li key={o} className="rounded-md bg-accent-doux px-2.5 py-1 text-xs font-semibold text-accent">
                              {o}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="space-y-10">
              <div>
                <h3 className="mb-6 text-sm font-semibold text-gris">{t.formation}</h3>
                <ol className="space-y-4">
                  {formations.map((f) => (
                    <li key={f.id} className="rounded-2xl border border-filet bg-white p-5">
                      <p className="text-xs font-semibold text-accent">{(en && f.periode_en) || f.periode}</p>
                      <h4 className="mt-1 font-bold text-encre">{(en && f.diplome_en) || f.diplome}</h4>
                      <p className="text-sm text-gris">{f.ecole}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="mb-4 text-sm font-semibold text-gris">{t.certifications}</h3>
                <ul className="divide-y divide-filet rounded-2xl border border-filet bg-white">
                  {certifications.map((c) => (
                    <li key={c.id} className="flex items-start justify-between gap-4 px-5 py-3.5 text-sm">
                      <span>
                        <span className="font-medium text-encre">{(en && c.nom_en) || c.nom}</span>
                        <span className="block text-gris">{c.organisme}</span>
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-gris">{(en && c.date_en) || c.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* À propos */}
        <section id="a-propos" className="scroll-mt-20 py-16 sm:py-24">
          <EnTeteSection numero="03" sur={t.sectionAPropos} titre={t.titreAPropos} />
          <div className="grid gap-10 md:grid-cols-[1.6fr_1fr]">
            <p className="text-base leading-relaxed text-gris sm:text-lg">{t.presentation}</p>
            <dl className="divide-y divide-filet rounded-2xl border border-filet bg-white">
              {t.encadre.map(([k, v]) => (
                <div key={k} className="px-5 py-3.5">
                  <dt className="text-xs font-medium text-gris">{k}</dt>
                  <dd className="font-semibold text-encre">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-20 pb-16 sm:pb-24">
          <div className="relative overflow-hidden rounded-3xl bg-encre px-5 py-12 text-center sm:px-12 sm:py-16">
            <Courbe className="absolute inset-x-0 bottom-0 h-32 w-full opacity-70" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">{t.titreContact}</h2>
              <p className="mx-auto mt-4 max-w-xl text-white/70">{t.texteContact}</p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-8 inline-flex max-w-full items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-encre transition hover:bg-accent hover:text-white sm:px-6 sm:text-base"
              >
                <IconeMail className="h-5 w-5 shrink-0" /> <span className="truncate">{CONTACT.email}</span>
              </a>
              <div className="mt-8 flex justify-center">
                <Reseaux sombre />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-filet py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-gris sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CONTACT.nom}. {t.droits}
          </p>
          <a href={t.autreLangue.href} className="hover:text-encre">
            {t.autreLangue.label}
          </a>
        </div>
      </footer>
    </div>
  );
}
