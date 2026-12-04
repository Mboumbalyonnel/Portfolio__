// Logos SVG (compétences de la bannière LinkedIn et réseaux). Aucun emoji.
type P = { className?: string };

export function LogoSql({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="sql-g" x1="0" x2="1">
          <stop offset="0" stopColor="#2f7fd8" />
          <stop offset="1" stopColor="#1f5fae" />
        </linearGradient>
      </defs>
      <path d="M8 14c0-5 11-8 24-8s24 3 24 8v36c0 5-11 8-24 8S8 55 8 50z" fill="url(#sql-g)" />
      <ellipse cx="32" cy="14" rx="24" ry="8" fill="#5aa7ff" />
      <path d="M8 26c0 5 11 8 24 8s24-3 24-8M8 38c0 5 11 8 24 8s24-3 24-8" stroke="#a9d1ff" strokeWidth="2" fill="none" />
      <text x="32" y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">SQL</text>
    </svg>
  );
}

export function LogoPowerBi({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="pbi-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c811" />
          <stop offset="1" stopColor="#e8a500" />
        </linearGradient>
        <linearGradient id="pbi-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9dc4a" />
          <stop offset="1" stopColor="#f2b800" />
        </linearGradient>
      </defs>
      <rect x="36" y="4" width="16" height="56" rx="3" fill="url(#pbi-a)" />
      <rect x="24" y="18" width="16" height="42" rx="3" fill="url(#pbi-b)" />
      <rect x="12" y="32" width="16" height="28" rx="3" fill="#fbe27a" />
    </svg>
  );
}

export function LogoDatabricks({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <g fill="none" stroke="#ff3621" strokeWidth="4" strokeLinejoin="round">
        <path d="M32 10 54 22 32 34 10 22z" />
        <path d="M10 32l22 12 22-12" />
        <path d="M10 42l22 12 22-12" />
      </g>
    </svg>
  );
}

export function LogoPython({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path
        d="M31.6 4c-14 0-13.1 6.1-13.1 6.1v6.3h13.3v1.9H13.2S4 17.3 4 31.6s8 13.8 8 13.8h4.8v-6.7s-.3-8 7.9-8h13.2s7.7.1 7.7-7.4V10.9S46.8 4 31.6 4zm-7.3 4.2a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8z"
        fill="#3776ab"
      />
      <path
        d="M32.4 60c14 0 13.1-6.1 13.1-6.1v-6.3H32.2v-1.9h18.6S60 46.7 60 32.4s-8-13.8-8-13.8h-4.8v6.7s.3 8-7.9 8H26.1s-7.7-.1-7.7 7.4v12.4S17.2 60 32.4 60zm7.3-4.2a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8z"
        fill="#ffd43b"
      />
    </svg>
  );
}

export function LogoAirflow({ className }: P) {
  // Hélice à quatre pales, couleurs d'Apache Airflow
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <path d="M32 32 10 54c-2-12 4-20 22-22z" fill="#017cee" />
      <path d="M32 32 54 10c2 12-4 20-22 22z" fill="#00ad46" />
      <path d="M32 32 10 10c12-2 20 4 22 22z" fill="#e43921" />
      <path d="M32 32 54 54c-12 2-20-4-22-22z" fill="#04d659" />
      <circle cx="32" cy="32" r="3" fill="#fff" />
    </svg>
  );
}

export function LogoFabric({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <defs>
        <linearGradient id="fab-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ce6c3" />
          <stop offset="1" stopColor="#1d9a77" />
        </linearGradient>
        <linearGradient id="fab-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2fb88f" />
          <stop offset="1" stopColor="#0b6a52" />
        </linearGradient>
      </defs>
      <path d="M22 6h34c-2 8-6 12-14 12H24c-4 0-6-6-2-12z" fill="url(#fab-a)" />
      <path d="M18 24h30c-2 8-6 12-14 12H22z" fill="url(#fab-a)" opacity=".85" />
      <path d="M22 6c-6 6-8 16-10 30-2 12-4 18-6 22 8 0 12-4 14-14l4-26c1-6 0-10-2-12z" fill="url(#fab-b)" />
    </svg>
  );
}

export function LogoGithub({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

export function LogoLinkedin({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function IconeMail({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

export function IconeTelechargement({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 4v11M7 10l5 5 5-5M5 19h14" />
    </svg>
  );
}

export function IconeFleche({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

// Logos fournis avec le site (choix possibles dans l'admin : « integre:cle »)
export const LOGOS_INTEGRES: Record<string, { nom: string; Logo: (p: P) => React.JSX.Element }> = {
  sql: { nom: "SQL", Logo: LogoSql },
  powerbi: { nom: "Power BI", Logo: LogoPowerBi },
  databricks: { nom: "Databricks", Logo: LogoDatabricks },
  python: { nom: "Python", Logo: LogoPython },
  airflow: { nom: "Apache Airflow", Logo: LogoAirflow },
  fabric: { nom: "Microsoft Fabric", Logo: LogoFabric },
};

/** Affiche le logo d'un outil : logo intégré ou image envoyée depuis l'admin */
export function LogoOutil({ logo, nom, className }: { logo: string; nom: string; className?: string }) {
  if (logo.startsWith("integre:")) {
    const L = LOGOS_INTEGRES[logo.slice(8)]?.Logo;
    return L ? <L className={className} /> : null;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/fichiers/${logo}`} alt={nom} className={`${className ?? ""} object-contain`} />;
}
