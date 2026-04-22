import React, { useState, useEffect } from 'react';
import { useWallet } from '../context/WalletProvider';
import { BarChart3, Fingerprint, Loader2, CheckCircle2, XCircle, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PollData {
  question: string;
  options: string[];
  votes: number[];
}

export const PollInterface: React.FC = () => {
  const { address, isConnected, connect, setError } = useWallet();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Mock data for initial UI (In real app, this would come from the contract)
  const [poll, setPoll] = useState<PollData>({
    question: "Which feature should we prioritize for the next update?",
    options: ["Native Swap UI", "Enhanced NFT Support", "Yield Farming Hub", "Governance Dashboard"],
    votes: [45, 32, 18, 55]
  });

  const totalVotes = poll.votes.reduce((a, b) => a + b, 0);

  const handleVote = async () => {
    if (!isConnected) {
      setError("Please connect your wallet first.");
      return;
    }
    if (selectedOption === null) return;

    setStatus('pending');
    setTxHash(null);
    setErrorMessage(null);

    try {
      // Simulate Stellar Transaction
      // In real scenario: const tx = await signTransaction(txBlob);
      console.log(`Casting vote for option ${selectedOption}`);
      
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate delay

      // Randomly simulate an error for demonstration (e.g. Transaction Refused)
      // Error Type 2: Transaction Refused by User
      // if (Math.random() < 0.3) throw new Error("Transaction rejected by user.");

      // Success
      setStatus('success');
      setTxHash("7f8a9b...c2d1"); // Simulated hash
      
      // Update local state to reflect the vote immediately
      const newVotes = [...poll.votes];
      newVotes[selectedOption]++;
      setPoll(prev => ({ ...prev, votes: newVotes }));

    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || "Failed to process transaction.");
    }
  };

  return (
    <main className="max-w-2xl mx-auto mt-12 px-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <div className="glass-card p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6 opacity-10">
          <Fingerprint size={120} className="text-primary" />
        </div>

        <div className="flex items-center gap-2 mb-6">
          <span className="status-badge status-success">Live Poll</span>
          <span className="text-xs text-text-muted font-bold ml-auto">{totalVotes} Total Votes</span>
        </div>

        <h2 className="text-3xl font-bold mb-8 leading-tight">{poll.question}</h2>

        <div className="space-y-4 mb-10">
          {poll.options.map((option, idx) => {
            const percentage = totalVotes > 0 ? Math.round((poll.votes[idx] / totalVotes) * 100) : 0;
            return (
              <div 
                key={idx}
                onClick={() => status === 'idle' && setSelectedOption(idx)}
                className={`poll-option ${selectedOption === idx ? 'selected' : ''}`}
              >
                <div className="progress-bar-bg" style={{ width: `${percentage}%` }} />
                <div className="poll-option-content">
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${selectedOption === idx ? 'border-primary bg-primary' : 'border-glass-border'}`}>
                      {selectedOption === idx && <div className="w-2 h-2 bg-white rounded-full" />}
                    </div>
                    <span className="font-semibold">{option}</span>
                  </div>
                  <span className="text-sm font-mono text-text-muted">
                    {poll.votes[idx]} ({percentage}%)
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-4">
          <button 
            onClick={handleVote}
            disabled={selectedOption === null || status === 'pending' || status === 'success'}
            className="btn-primary w-full h-14 justify-center text-lg"
          >
            {status === 'pending' ? (
              <>
                <Loader2 className="animate-spin" />
                Processing...
              </>
            ) : status === 'success' ? (
              <>
                <CheckCircle2 />
                Vote Cast Successfully
              </>
            ) : (
              'Cast Your Vote'
            )}
          </button>

          <AnimatePresence>
            {status !== 'idle' && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className={`p-4 rounded-2xl flex flex-col gap-2 ${
                  status === 'success' ? 'bg-secondary/10 border border-secondary/30' : 
                  status === 'error' ? 'bg-accent/10 border border-accent/30' : 
                  'bg-white/5 border border-white/10'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {status === 'pending' && <Loader2 size={16} className="animate-spin text-primary" />}
                    {status === 'success' && <CheckCircle2 size={16} className="text-secondary" />}
                    {status === 'error' && <XCircle size={16} className="text-accent" />}
                    <span className={`text-sm font-bold uppercase tracking-wider ${
                      status === 'success' ? 'text-secondary' : 
                      status === 'error' ? 'text-accent' : 'text-text-muted'
                    }`}>
                      {status === 'pending' ? 'Transaction Initiated' : 
                       status === 'success' ? 'Transaction Confirmed' : 'Transaction Failed'}
                    </span>
                  </div>
                  {txHash && (
                    <a 
                      href={`https://stellar.expert/explorer/testnet/tx/${txHash}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-xs flex items-center gap-1 text-secondary hover:underline font-bold"
                    >
                      View on Explorer <ExternalLink size={12} />
                    </a>
                  )}
                </div>
                
                {errorMessage && (
                  <p className="text-xs font-medium text-accent mt-1">
                    {errorMessage}
                  </p>
                )}
                
                {status === 'pending' && (
                  <p className="text-xs text-text-muted mt-1 italic">
                    Waiting for network consensus... Please sign the request in Freighter.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
};
