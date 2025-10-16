import { useQuery } from "@tanstack/react-query";
import { AnchorWallet } from "@solana/wallet-adapter-react";
import { anchorProgram } from "@/util/anchorProgram";
import { getPlayerPDA } from "@/types/lumberjack";
import { useEffect, useState } from "react";

export type Stats = {
  energy: number;
  wood: number;
  lastLogin: number;
};

const MAX_ENERGY = 10;
const TIME_TO_REFILL_ENERGY = 30; // 30 giây

// Fetch dữ liệu gốc từ blockchain
export const fetchPlayerStats = async (wallet: AnchorWallet): Promise<Stats> => {
  const program = await anchorProgram(wallet as any);
  const [playerPDA] = getPlayerPDA(wallet.publicKey);
  const account: any = await (program.account as any).playerData.fetch(playerPDA);

  return {
    energy: Number(account.energy),
    wood: Number(account.wood),
    lastLogin: Number(account.lastLogin),
  };
};

// Custom hook chính
export const usePlayerStats = (wallet: AnchorWallet | null) => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["playerStats", wallet?.publicKey?.toBase58()],
    queryFn: () => {
      if (!wallet) throw new Error("Wallet not connected");
      return fetchPlayerStats(wallet);
    },
    enabled: !!wallet,
    staleTime: 1000 * 60, // cache 1 phút
  });

  // state realtime energy
  const [energy, setEnergy] = useState<number>(0);

  // cập nhật realtime khi data đổi
  useEffect(() => {
    if (!data) return;

    const { energy: baseEnergy, lastLogin } = data;
    let currentEnergy = baseEnergy;
    let lastUpdate = lastLogin * 1000; // ms

    const updateEnergyDisplay = () => {
      if (currentEnergy >= MAX_ENERGY) return;

      const now = Date.now();
      const timePassed = Math.floor((now - lastUpdate) / 1000);
      const energyToAdd = Math.floor(timePassed / TIME_TO_REFILL_ENERGY);

      if (energyToAdd > 0) {
        currentEnergy = Math.min(MAX_ENERGY, currentEnergy + energyToAdd);
        lastUpdate += energyToAdd * TIME_TO_REFILL_ENERGY * 1000;
        setEnergy(currentEnergy);
      }
    };

    // khởi tạo ban đầu
    updateEnergyDisplay();
    setEnergy(currentEnergy);

    // mỗi giây kiểm tra refill
    const interval = setInterval(updateEnergyDisplay, 1000);
    return () => clearInterval(interval);
  }, [data]);

  return {
    data: data ? { ...data, energy } : undefined,
    isLoading,
    refetch,
  };
};
