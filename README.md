# Portfolio – Lyonnel Mboumba

Next.js 16 déployé sur **Cloudflare Workers** (OpenNext), avec :

- **D1** : base des projets (`migrations/`)
- **Workers KV** : images des projets, logos et CV déposés depuis l'admin (gratuit, sans carte bancaire)
- **/admin** : espace protégé par mot de passe (ajout / modification / suppression de projets avec images, remplacement du CV)

## En local

```powershell
npm install
copy .dev.vars.example .dev.vars   # puis choisir ADMIN_PASSWORD et SESSION_SECRET
npm run db:local                   # crée la base D1 locale
npm run dev                        # http://localhost:3000, admin : /admin
```

## Mise en ligne sur Cloudflare (une seule fois)

```powershell
npx wrangler login
npx wrangler d1 create portfolio-lyonnel          # copier le database_id dans wrangler.jsonc
npx wrangler kv namespace create portfolio-lyonnel-fichiers   # copier l'id dans wrangler.jsonc
npm run db:distant
npm run deploy
npx wrangler secret put SESSION_SECRET            # une longue chaîne aléatoire
npx wrangler secret put ADMIN_PASSWORD            # ton mot de passe admin
```

Ensuite, chaque mise à jour du code : `npm run deploy`. Les projets et le CV se gèrent depuis `/admin`, sans redéployer.

## Où modifier quoi

- Formation et certifications : depuis l'admin (`/admin/parcours`)
- Outils (logos) et compétences écrites : depuis l'admin (`/admin/outils`)
- Textes FR/EN (accroche, présentation, expériences) : `src/lib/profil.ts`
- Version anglaise du site : `/en`
- Logos des compétences : `src/components/logos.tsx` (liste `COMPETENCES`)
- Photo : `public/photo-lyonnel.png` · CV par défaut : `public/cv-lyonnel-mboumba.pdf`
