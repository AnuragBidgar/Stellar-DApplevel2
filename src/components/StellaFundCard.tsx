import React, { useState } from 'react';
import { useWallet } from '../context/WalletProvider';
import { TransactionOverlay } from './TransactionOverlay';
import type { TxStep } from './TransactionOverlay';
import { Globe2, Users, Coins, ArrowRight, Sparkles, Key } from 'lucide-react';

import { TransactionBuilder, Networks, Horizon, Operation } from '@stellar/stellar-sdk';
import { signTransaction } from '@stellar/freighter-api';

export const StellaFundCard: React.FC = () => {
  const { isConnected, connect, address } = useWallet();
  const [txStep, setTxStep] = useState<TxStep>('idle');
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [donationAmount, setDonationAmount] = useState("10");

  const goal = 50000;
  const currentFunds = 32450;
  const backers = 124;
  const percentage = Math.round((currentFunds / goal) * 100);

  const handleDonate = async () => {
    if (!isConnected || !address) {
      await connect();
      return;
    }

    setTxStep('sign');
    setError(null);
    setTxHash(null);

    try {
      const server = new Horizon.Server("https://horizon-testnet.stellar.org");
      
      let accountResponse;
      try {
        accountResponse = await server.loadAccount(address);
      } catch (err: any) {
        if (err.response?.status === 404) {
          throw new Error("Account not found on Testnet. Please fund your wallet using the Stellar Friendbot.");
        }
        throw err;
      }
      
      const transaction = new TransactionBuilder(accountResponse, {
        fee: "1000",
        networkPassphrase: Networks.TESTNET, // "Test SDF Network ; September 2015"
      })
        .addOperation(Operation.bumpSequence({
          bumpTo: (BigInt(accountResponse.sequence) + BigInt(1)).toString(),
        }))
        .setTimeout(60)
        .build();

      const xdr = transaction.toXDR();

      setTxStep('sign');

      // Freighter API v6+: throws on error, returns { signedTxXdr: string } on success
      const resultObj = await signTransaction(xdr, {
        networkPassphrase: Networks.TESTNET, // "Test SDF Network ; September 2015"
      });

      // v6 always returns an object with signedTxXdr
      const signedXdr: string = (resultObj as any).signedTxXdr ?? (resultObj as any);
      if (!signedXdr || typeof signedXdr !== 'string') {
        throw new Error("Transaction signature failed or was cancelled.");
      }

      setTxStep('broadcast');

      // Stellar SDK v15: submitTransaction requires a parsed Transaction object, not raw XDR
      const signedTx = TransactionBuilder.fromXDR(signedXdr, Networks.TESTNET);
      const submissionResult = await server.submitTransaction(signedTx);

      setTxHash(submissionResult.hash);
      setTxStep('confirm');

    } catch (err: any) {
      setTxStep('error');
      const msg = err.message || "Stellar network error.";
      setError(msg);
    }
  };

  return (
    <div className="container pb-20">
      <div className="campaign-card animate-float" style={{ animationDelay: '0s' }}>
        <div className="campaign-image">
          <div className="status-badge">Active Campaign</div>
          <h2 className="text-5xl font-playfair font-bold mb-4 leading-tight">Cosmic Reef Restoration</h2>
          <p className="text-lg opacity-80 mb-6">Restoring 5,000 square meters of biodiversity using decentralized funding and real-time on-chain verification.</p>
          <div className="flex gap-8">
            <div className="flex items-center gap-2">
              <Globe2 size={20} className="text-emerald" />
              <span className="text-xs font-bold uppercase tracking-widest">Great Barrier</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={20} className="text-emerald" />
              <span className="text-xs font-bold uppercase tracking-widest">{backers} Backers</span>
            </div>
          </div>
        </div>

        <div className="content-area">
          <div className="flex justify-between items-baseline">
            <h3 className="text-5xl font-playfair font-bold text-emerald">
              {currentFunds.toLocaleString()} <span className="text-2xl text-text-muted font-sans uppercase">XLM</span>
            </h3>
            <span className="text-text-muted font-bold">Goal: {goal.toLocaleString()} XLM</span>
          </div>

          <div className="progress-container">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${percentage}%` }}></div>
            </div>
            <div className="flex justify-between mt-4">
              <span className="text-sm font-bold text-emerald">{percentage}% Raised</span>
              <span className="text-sm text-text-muted font-medium italic">14 days left</span>
            </div>
          </div>

          <div className="donation-box">
            <label className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4 block">Contribution Amount</label>
            <div className="relative">
              <input 
                type="number" 
                value={donationAmount}
                onChange={(e) => setDonationAmount(e.target.value)}
                className="w-full bg-navy-deep border border-white/10 rounded-2xl p-6 text-3xl font-bold text-white focus:outline-none focus:border-emerald transition-colors"
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-text-muted font-bold text-xl">XLM</span>
            </div>

            <button 
              onClick={handleDonate}
              className="btn-donate group"
            >
              <div className="flex items-center justify-center gap-3">
                {isConnected ? 'Fund Project' : 'Connect to Start'}
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </div>
            </button>
            
            <p className="text-[10px] text-center text-text-muted mt-6 uppercase tracking-widest font-bold">
              Secure Transaction via Stellar Soroban
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8 mt-12">
        {[
          { icon: Coins, label: "Low Fees", val: "≈0.00001 XLM" },
          { icon: Sparkles, label: "Instant Execution", val: "5-6 Seconds" },
          { icon: Key, label: "Self-Custody", val: "ED25519 Secure" }
        ].map((feat, i) => (
          <div key={i} className="bg-navy-light p-8 rounded-[32px] border border-white/5 flex flex-col items-center gap-4 text-center">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-emerald">
              <feat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-text-muted mb-1">{feat.label}</p>
              <p className="text-lg font-bold">{feat.val}</p>
            </div>
          </div>
        ))}
      </div>

      <TransactionOverlay 
        step={txStep} 
        error={error} 
        txHash={txHash} 
        onClose={() => setTxStep('idle')} 
      />
    </div>
  );
};
