"use client";

import React from "react";
import { usePlayerRank } from "@/hooks/usePlayerRank";
import { useAnchorWallet } from "@solana/wallet-adapter-react";

interface PlayerRankProps {
  wood: number;
}

export const PlayerRank: React.FC<PlayerRankProps> = ({ wood }) => {
  const wallet = useAnchorWallet();
  const { data: rank, isLoading, error } = usePlayerRank(wallet as any, wood);
  
  if (!wallet || wood === 0) {
    return (
      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
        <div className="text-xs uppercase tracking-wide text-slate-400">Global Rank</div>
        <div className="mt-1 text-sm text-slate-400">Connect wallet to see rank</div>
      </div>
    );
  }

   // THÊM ERROR HANDLING
   if (error) {
    return (
      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
        <div className="text-xs uppercase tracking-wide text-slate-400">Global Rank</div>
        <div className="mt-1 text-sm text-yellow-400">Please init histogram first</div>
      </div>
    );
  }


  if (isLoading) {
    return (
      <div className="rounded-lg border border-white/10 bg-white/5 p-3">
        <div className="text-xs uppercase tracking-wide text-slate-400">Global Rank</div>
        <div className="mt-1 text-sm text-slate-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-3">
      <div className="text-xs uppercase tracking-wide text-slate-400">Global Rank</div>
      <div className="mt-1 text-xl font-bold">
        #{rank?.toLocaleString()}
      </div>
      <div className="text-xs text-slate-400 mt-1">
        Bucket {Math.floor(wood / 10) * 10}-{Math.floor(wood / 10) * 10 + 9}
      </div>
    </div>
  );
};

export default PlayerRank;
