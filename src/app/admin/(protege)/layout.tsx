import Link from "next/link";
import { exigerAdmin } from "@/lib/auth";
import { seDeconnecter } from "../actions";

export const dynamic = "force-dynamic";

export default async function LayoutAdmin({ children }: { children: React.ReactNode }) {
  await exigerAdmin();
  return (
    <div className="min-h-screen bg-[#071631] text-slate-200">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/admin" className="font-bold text-white">
            Admin<span className="text-cyan-300">.</span>
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link href="/admin" className="text-slate-300 hover:text-cyan-300">
              Projets et CV
            </Link>
            <Link href="/admin/outils" className="text-slate-300 hover:text-cyan-300">
              Outils et compétences
            </Link>
            <Link href="/admin/parcours" className="text-slate-300 hover:text-cyan-300">
              Formation et certifications
            </Link>
            <Link href="/" target="_blank" className="text-slate-300 hover:text-cyan-300">
              Voir le site
            </Link>
            <form action={seDeconnecter}>
              <button className="text-slate-300 hover:text-cyan-300">Se déconnecter</button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10">{children}</main>
    </div>
  );
}
