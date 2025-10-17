"use client";

import React, { useState, useEffect } from "react";
import { useAnchorWallet } from "@solana/wallet-adapter-react";
import { usePlayerStats } from "@/hooks/usePlayerStats";
import { PlayerRank } from "./PlayerRank";

const MAX_ENERGY = 10;
const TIME_TO_REFILL_ENERGY = 60; // seconds

export const PlayerStats: React.FC = () => {
  const wallet = useAnchorWallet();
  const { data, isLoading, refetch } = usePlayerStats(wallet as any);

  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!data) return;

    const interval = setInterval(() => {
      const now = Date.now() / 1000;
      const diff = now - data.lastLogin;
      const remaining = Math.max(0, TIME_TO_REFILL_ENERGY - (diff % TIME_TO_REFILL_ENERGY));
      setTimeLeft(Math.floor(remaining));
    }, 1000);

    return () => clearInterval(interval);
  }, [data]);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold tracking-tight">Player Stats</h3>
        <button
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
          onClick={() => refetch()}
          disabled={!wallet || isLoading}
        >
          {isLoading ? "Loading..." : "Refresh"}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-4">
        {data ? (
          <>
            {/* ENERGY */}
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-xs uppercase tracking-wide text-slate-400">Energy</div>
              <div className="mt-1 text-xl font-bold">
                {data.energy}/{MAX_ENERGY}
              </div>
              {data.energy < MAX_ENERGY && (
                <div className="text-xs text-slate-400 mt-1">
                  Next refill in: {timeLeft}s
                </div>
              )}
            </div>

            {/* WOOD */}
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <div className="text-xs uppercase tracking-wide text-slate-400">Wood</div>
              <div className="mt-1 text-xl font-bold">{data.wood}</div>
            </div>

            {/* LAST LOGIN */}
            <div className="rounded-lg border border-white/10 bg-white/5 p-3 sm:col-span-1 col-span-1">
              <div className="text-xs uppercase tracking-wide text-slate-400">Last Login</div>
              <div className="mt-1 text-sm font-medium">
                {new Date(data.lastLogin * 1000).toLocaleString()}
              </div>
            </div>

            {/* RANK */}
            <PlayerRank wood={data.wood} />
          </>
        ) : (
          <div className="col-span-full rounded-lg border border-dashed border-white/10 bg-white/5 p-4 text-sm text-slate-400">
            No data. Connect wallet and refresh.
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerStats;
