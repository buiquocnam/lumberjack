"use client";

import React, { useState } from "react";
import { useAnchorWallet } from "@solana/wallet-adapter-react";
import { initPlayer, chopWood, initHistogram } from "@/program/playAnchor";
import { useQueryClient } from "@tanstack/react-query";
export const Actions: React.FC = () => {
  const wallet = useAnchorWallet();
  const [loading, setLoading] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const onInit = async () => {
    if (!wallet || loading === "init") return; 
    setLoading("init");
    try {
      await initPlayer(wallet as any);
      await queryClient.invalidateQueries({ queryKey: ["playerStats", wallet.publicKey?.toBase58()] });
    } finally {
      setLoading(null);
    }
  };

  const onChop = async () => {
    if (!wallet) return;
    setLoading("chop");
    try {
      await chopWood(wallet as any);
      await queryClient.invalidateQueries({ queryKey: ["playerStats", wallet.publicKey?.toBase58()] });
      await queryClient.invalidateQueries({ queryKey: ["playerRank"] });
    } finally {
      setLoading(null);
    }
  };

  const onInitHistogram = async () => {
    if (!wallet || loading === "histogram") return;
    setLoading("histogram");
    try {
      await initHistogram(wallet as any);
      console.log("Histogram initialized successfully");
      // Refresh histogram status và player rank
      await queryClient.invalidateQueries({ queryKey: ["histogramStatus"] });
      await queryClient.invalidateQueries({ queryKey: ["playerRank"] });
    } catch (error) {
      console.error("Failed to init histogram:", error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-emerald-500/90 px-4 py-2 text-sm font-medium text-white shadow hover:bg-emerald-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        onClick={onInit}
        disabled={!wallet || loading==="init"}
      >
        {loading === "init" ? "Initializing..." : "Init Player"}
      </button>
      <button
        className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-indigo-500/90 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
        onClick={onChop}
        disabled={!wallet || loading==="chop"}
      >
        {loading === "chop" ? "Chopping..." : "Chop Wood"}
      </button>
      <button
        className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-purple-500/90 px-4 py-2 text-sm font-medium text-white shadow hover:bg-purple-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 disabled:cursor-not-allowed disabled:opacity-60"
        onClick={onInitHistogram}
        disabled={!wallet || loading==="histogram"}
      >
        {loading === "histogram" ? "Initializing..." : "Init Histogram"}
      </button>
    </div>
  );
};

export default Actions;


