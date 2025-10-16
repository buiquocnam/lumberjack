import React from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

const ConnectWalletButton = () => {
  return (
    <div className="[&>button]:rounded-lg [&>button]:border [&>button]:border-white/10 [&>button]:bg-white/10 [&>button]:px-3 [&>button]:py-2 [&>button]:text-sm [&>button]:font-medium [&>button]:text-slate-100 [&>button:hover]:bg-white/20 [&>button]:shadow">
      <WalletMultiButton />
    </div>
  );
};

export default ConnectWalletButton;