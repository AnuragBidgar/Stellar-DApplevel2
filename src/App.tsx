import { WalletProvider } from './context/WalletProvider';
import { Header } from './components/Header';
import { StellaFundCard } from './components/StellaFundCard';

function App() {
  return (
    <WalletProvider>
      <div className="min-h-screen">
        <Header />
        <main className="py-20">
          <StellaFundCard />
        </main>
        
        <footer className="container py-20 border-t border-white/5 text-center">
          <p className="text-[10px] text-text-muted font-bold uppercase tracking-[0.3em]">
            StellaFund Protocol • Level 2 Certification • Secured by Soroban
          </p>
        </footer>
      </div>
    </WalletProvider>
  );
}

export default App;
