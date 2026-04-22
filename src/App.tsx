import { WalletProvider } from './context/WalletProvider';
import { Header } from './components/Header';
import { PollInterface } from './components/PollInterface';

function App() {
  return (
    <WalletProvider>
      <div className="min-h-screen pb-20">
        <Header />
        <PollInterface />
        
        <footer className="max-w-2xl mx-auto mt-12 text-center text-text-muted text-xs font-medium uppercase tracking-widest opacity-60">
          Built with Soroban & Stellar • Level 2 Certification
        </footer>
      </div>
    </WalletProvider>
  );
}

export default App;
