"use client";

import dynamic from "next/dynamic";
import { Actions } from "@/components/Actions";
const Wallets = dynamic(() => import("@/components/ConnectWalletButton"), { ssr: false });
import { PlayerStats } from "@/components/PlayerStats";

export default function Home() {
  return (

    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Lumberjack</h1>
            <p className="mt-1 text-sm text-slate-400">Chop wood. Stack stats. On Solana.</p>
          </div>
          <div className="shrink-0">
            <Wallets />
          </div>
        </header>

        <main>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="rounded-xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-slate-950/30 backdrop-blur">
              <h2 className="mb-3 text-lg font-medium">Actions</h2>
              <Actions />
            </section>

            <section className="rounded-xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-slate-950/30 backdrop-blur">
              <PlayerStats />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
