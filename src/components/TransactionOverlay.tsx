import React from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, Key, Send, Sparkles, XCircle, ExternalLink } from 'lucide-react';

export type TxStep = 'idle' | 'sign' | 'broadcast' | 'confirm' | 'error';

interface TransactionOverlayProps {
  step: TxStep;
  error?: string | null;
  txHash?: string | null;
  onClose: () => void;
}

export const TransactionOverlay: React.FC<TransactionOverlayProps> = ({ step, error, txHash, onClose }) => {
  if (step === 'idle') return null;

  const steps = [
    { key: 'sign', label: 'Sign', icon: Key },
    { key: 'broadcast', label: 'Send', icon: Send },
    { key: 'confirm', label: 'Verify', icon: Sparkles },
  ];

  const currentStepIndex = steps.findIndex(s => s.key === step);

  return (
    <div className="overlay-backdrop">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="tx-modal"
      >
        {step === 'error' ? (
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center text-red-500">
              <XCircle size={48} />
            </div>
            <div>
              <h2 className="text-3xl font-playfair mb-2">Something went wrong</h2>
              <p className="text-text-muted">{error || "The transaction could not be processed."}</p>
            </div>
            <button onClick={onClose} className="btn-donate bg-navy-light text-white border border-white/10 w-auto px-10">
              Try Again
            </button>
          </div>
        ) : step === 'confirm' ? (
          <div className="flex flex-col items-center gap-6">
            <div className="w-24 h-24 bg-emerald/20 rounded-full flex items-center justify-center text-emerald shadow-[0_0_50px_rgba(16,185,129,0.3)]">
              <Check size={56} strokeWidth={3} />
            </div>
            <div>
              <h2 className="text-4xl font-playfair mb-3">Contribution Confirmed</h2>
              <p className="text-text-muted mb-6">Your support for the Cosmic Reef is now on-chain.</p>
              
              {txHash && (
                <a 
                  href={`https://stellar.expert/explorer/testnet/tx/${txHash}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 text-emerald font-bold hover:underline justify-center"
                >
                  View on Explorer <ExternalLink size={16} />
                </a>
              )}
            </div>
            <button onClick={onClose} className="btn-donate w-auto px-10">
              Back to Campaign
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-playfair mb-2">
                {step === 'sign' ? "Authorize Transaction" : "Broadcasting to Stellar..."}
              </h2>
              <p className="text-text-muted">
                {step === 'sign' ? "Please confirm the request in your Freighter wallet." : "Awaiting network consensus (Layer 1)."}
              </p>
            </div>

            <div className="step-indicator w-full">
              {steps.map((s, idx) => {
                const isActive = step === s.key;
                const isCompleted = currentStepIndex > idx;
                const Icon = s.icon;

                return (
                  <div key={s.key} className="flex flex-col items-center gap-3">
                    <div className={`step-dot ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                      {isCompleted ? <Check size={16} /> : <Icon size={16} />}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${isActive || isCompleted ? 'text-emerald' : 'text-text-muted'}`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Loader2 className="animate-spin text-emerald" size={32} />
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
