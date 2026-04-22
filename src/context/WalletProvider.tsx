import React, { createContext, useContext, useState, useEffect } from 'react';
import { isConnected, getAddress, setAllowed } from '@stellar/freighter-api';

interface WalletContextType {
  address: string | null;
  isConnected: boolean;
  isInstalling: boolean;
  connect: () => Promise<void>;
  error: string | null;
  setError: (err: string | null) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [address, setAddress] = useState<string | null>(null);
  const [isInstalling, setIsInstalling] = useState(false);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      const result = await isConnected();
      const isConn = typeof result === 'boolean' ? result : result.isConnected;
      setConnected(isConn);
      if (isConn) {
        const addrResult = await getAddress();
        const addr = typeof addrResult === 'string' ? addrResult : addrResult.address;
        if (addr) setAddress(addr);
      }
    } catch (err) {
      console.error("Connection check failed", err);
    }
  };

  const connect = async () => {
    setError(null);
    try {
      const result = await isConnected();
      const hasFreighter = typeof result === 'boolean' ? result : result.isConnected;
      if (!hasFreighter) {
        // Error Type 1: Wallet Not Installed
        setError("Freighter wallet not found. Please install the extension.");
        setIsInstalling(true);
        return;
      }

      await setAllowed();
      const addrResult = await getAddress();
      const addr = typeof addrResult === 'string' ? addrResult : addrResult.address;
      setAddress(addr);
      setConnected(true);
    } catch (err: any) {
      // Error Type 2: Connection Rejected
      setError(err.message || "Failed to connect to wallet.");
    }
  };

  return (
    <WalletContext.Provider value={{ address, isConnected: connected, isInstalling, connect, error, setError }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) throw new Error("useWallet must be used within a WalletProvider");
  return context;
};
