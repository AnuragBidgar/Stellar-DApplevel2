import React, { createContext, useContext, useState, useEffect } from 'react';
import { isConnected, getAddress, setAllowed, signTransaction } from '@stellar/freighter-api';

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
      const connected = await isConnected();
      setConnected(connected);
      if (connected) {
        const addr = await getAddress();
        if (addr) setAddress(addr);
      }
    } catch (err) {
      console.error("Connection check failed", err);
    }
  };

  const connect = async () => {
    setError(null);
    try {
      const hasFreighter = await isConnected();
      if (!hasFreighter) {
        // Error Type 1: Wallet Not Installed
        setError("Freighter wallet not found. Please install the extension.");
        setIsInstalling(true);
        return;
      }

      const allowed = await setAllowed();
      if (allowed) {
        const addr = await getAddress();
        setAddress(addr);
        setConnected(true);
      }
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
