import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "./env";

// Session admin : cookie « expiration.signature » signé en HMAC-SHA256 (Web Crypto, compatible Workers).
const COOKIE = "admin_session";
const DUREE_S = 60 * 60 * 24 * 7; // 7 jours

async function signer(texte: string): Promise<string> {
  const cle = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(env().SESSION_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", cle, new TextEncoder().encode(texte));
  return btoa(String.fromCharCode(...new Uint8Array(sig)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function egaux(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function motDePasseValide(saisi: string): Promise<boolean> {
  const attendu = env().ADMIN_PASSWORD;
  if (!attendu) return false;
  // Comparaison des empreintes pour un temps constant
  return egaux(await signer("pw:" + saisi), await signer("pw:" + attendu));
}

export async function ouvrirSession() {
  const exp = Math.floor(Date.now() / 1000) + DUREE_S;
  const valeur = `${exp}.${await signer(String(exp))}`;
  (await cookies()).set(COOKIE, valeur, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DUREE_S,
  });
}

export async function fermerSession() {
  (await cookies()).delete(COOKIE);
}

export async function estConnecte(): Promise<boolean> {
  const valeur = (await cookies()).get(COOKIE)?.value;
  if (!valeur) return false;
  const [exp, sig] = valeur.split(".");
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  return egaux(sig, await signer(exp));
}

export async function exigerAdmin() {
  if (!(await estConnecte())) redirect("/admin/connexion");
}
