"use client";

import { useEffect, useRef, useState } from "react";
import { LogoGithub } from "./logos";

type Props = {
  titre: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  images: string[]; // URLs
  libelles: { details: string; voirPlus: string; fermer: string; precedente: string; suivante: string };
};

function Fleche({ sens }: { sens: "g" | "d" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={sens === "g" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

function Technos({ liste }: { liste: string[] }) {
  if (liste.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {liste.map((t) => (
        <li key={t} className="rounded-md bg-accent-doux px-2.5 py-1 text-xs font-semibold text-accent">
          {t}
        </li>
      ))}
    </ul>
  );
}

function BoutonGithub({ url, libelle }: { url: string; libelle: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-fit items-center gap-2 rounded-lg bg-encre px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent"
    >
      <LogoGithub className="h-4 w-4" />
      {libelle}
    </a>
  );
}

export default function CarteProjet({ titre, description, technologies, githubUrl, images, libelles }: Props) {
  const [active, setActive] = useState(0);
  const dialogue = useRef<HTMLDialogElement>(null);
  const n = images.length;
  const aller = (d: number) => setActive((i) => (i + d + n) % n);

  const ouvrir = (i = active) => {
    setActive(i);
    dialogue.current?.showModal();
  };

  // Flèches du clavier dans la fenêtre
  useEffect(() => {
    const d = dialogue.current;
    if (!d || n < 2) return;
    const touche = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + n) % n);
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % n);
    };
    d.addEventListener("keydown", touche);
    return () => d.removeEventListener("keydown", touche);
  }, [n]);

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-filet bg-white shadow-[0_1px_2px_rgba(14,23,38,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(14,23,38,0.25)]">
        <button
          type="button"
          onClick={() => ouvrir(0)}
          className="relative block aspect-video overflow-hidden border-b border-filet bg-[#eef1f6]"
          aria-label={`${libelles.details} : ${titre}`}
        >
          {n > 0 ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={images[0]} alt={titre} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
          ) : (
            <div className="grille-fond flex h-full w-full items-center justify-center">
              <svg viewBox="0 0 64 64" className="h-12 w-12 text-accent/50" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                <path d="M10 52V30M24 52V18M38 52V36M52 52V12" strokeLinecap="round" />
              </svg>
            </div>
          )}
          {n > 1 && (
            <span className="absolute bottom-3 right-3 rounded-md bg-encre/80 px-2 py-1 text-xs font-semibold text-white">
              {n} images
            </span>
          )}
        </button>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <h4 className="text-lg font-bold text-encre">{titre}</h4>
          <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-gris">{description}</p>
          <Technos liste={technologies} />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => ouvrir(0)}
              className="inline-flex items-center rounded-lg border border-filet px-4 py-2 text-sm font-semibold text-encre transition hover:border-encre"
            >
              {libelles.details}
            </button>
            {githubUrl && <BoutonGithub url={githubUrl} libelle={libelles.voirPlus} />}
          </div>
        </div>
      </article>

      {/* Fenêtre de détail : toutes les images et la description complète */}
      <dialog
        ref={dialogue}
        onClick={(e) => e.target === dialogue.current && dialogue.current?.close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-white p-0 text-encre backdrop:bg-encre/70 backdrop:backdrop-blur-sm sm:m-auto sm:h-auto sm:max-h-[92vh] sm:w-[min(960px,94vw)] sm:rounded-2xl"
      >
        <div className="flex h-full max-h-dvh flex-col sm:max-h-[92vh]">
          <div className="flex items-center justify-between gap-4 border-b border-filet px-5 py-3.5">
            <h3 className="truncate text-lg font-bold">{titre}</h3>
            <button
              type="button"
              onClick={() => dialogue.current?.close()}
              aria-label={libelles.fermer}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gris hover:bg-fond hover:text-encre"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain">
            {n > 0 && (
              <div className="bg-[#0e1726]">
                <div className="relative flex h-[42vh] items-center sm:h-[min(60vh,520px)] justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={images[active]} alt={`${titre} (${active + 1}/${n})`} className="max-h-full max-w-full object-contain" />
                  {n > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => aller(-1)}
                        aria-label={libelles.precedente}
                        className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-encre shadow hover:bg-white"
                      >
                        <Fleche sens="g" />
                      </button>
                      <button
                        type="button"
                        onClick={() => aller(1)}
                        aria-label={libelles.suivante}
                        className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-encre shadow hover:bg-white"
                      >
                        <Fleche sens="d" />
                      </button>
                      <span className="absolute bottom-3 rounded-md bg-black/60 px-2 py-1 text-xs text-white">
                        {active + 1} / {n}
                      </span>
                    </>
                  )}
                </div>
                {n > 1 && (
                  <div className="flex gap-2 overflow-x-auto px-4 py-3">
                    {images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setActive(i)}
                        aria-label={`Image ${i + 1}`}
                        className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition ${
                          i === active ? "border-white" : "border-transparent opacity-50 hover:opacity-100"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-5 p-6">
              <p className="whitespace-pre-line leading-relaxed text-gris">{description}</p>
              <Technos liste={technologies} />
              {githubUrl && <BoutonGithub url={githubUrl} libelle={libelles.voirPlus} />}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
