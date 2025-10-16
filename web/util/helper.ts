export const truncatedPublicKey = (publicKey: string, chars: number = 4): string => {
    if (!publicKey) return '';
    return `${publicKey.slice(0, chars)}...${publicKey.slice(-chars)}`;
  };