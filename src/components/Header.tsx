import React from 'react';
import { useWallet } from '../context/WalletProvider';
import { Wallet, LogOut, CheckCircle, AlertCircle } from 'lucide-react';

export const Header: React.FC = () => {
  const { address, connect, isConnected, error } = useWallet();

  return (
    <header className="glass-card mt-6 mx-auto max-w-5xl px-8 py-4 flex justify-between items-center animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/20 rounded-xl">
          <Wallet className="text-primary" size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">PulsePoll</h1>
          <p className="text-xs text-text-muted font-medium uppercase tracking-widest">Stellar Network</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {isConnected && address ? (
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-text-muted font-semibold uppercase">Connected Account</p>
              <p className="text-sm font-mono text-secondary">
                {address.slice(0, 4)}...{address.slice(-4)}
              </p>
            </div>
            <div className="h-10 w-10 glass-card flex items-center justify-center border-secondary/30">
              <CheckCircle className="text-secondary" size={20} />
            </div>
          </div>
        ) : (
          <button onClick={connect} className="btn-primary">
            <Wallet size={18} />
            Connect Wallet
          </button>
        )}
      </div>

      {error && !isConnected && (
        <div className="absolute top-full left-0 right-0 mt-4 mx-auto max-w-md glass-card p-4 border-accent/30 bg-accent/5 flex items-center gap-3 animate-fade-in">
          <AlertCircle className="text-accent" size={20} />
          <p className="text-sm font-medium text-accent">{error}</p>
        </div>
      )}
    </header>
  );
};
