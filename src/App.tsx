import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ProfileWizard } from './pages/ProfileWizard';
import { Products } from './pages/Products';
import { Toast } from './components/ui/Toast';
import { 
  Dumbbell, LogOut, User, ShoppingBag, 
  Settings, Sparkles, RefreshCw 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type PageType = 'wizard' | 'products';

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

const NavigationAndPages: React.FC<{
  onShowToast: (msg: string, type: ToastState['type']) => void;
}> = ({ onShowToast }) => {
  const { user, profile, logout, name } = useAuth();
  
  // Track active sub-page
  const [currentPage, setCurrentPage] = useState<PageType>(
    profile ? 'products' : 'wizard'
  );

  const getFirstName = () => {
    if (name) {
      return name.trim().split(/\s+/)[0];
    }
    if (user?.email) {
      return user.email.split('@')[0];
    }
    return '';
  };
  const firstName = getFirstName();

  // Auto-switch to products once profile is saved, or let them toggle back manually
  const handleWizardComplete = () => {
    setCurrentPage('products');
  };

  return (
    <div className="min-h-screen bg-brand-bg text-white flex flex-col">
      {/* 1. Sleek Sporty Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-brand-bg/85 backdrop-blur-md border-b border-brand-border px-4 py-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3 text-brand-primary cursor-pointer" onClick={() => setCurrentPage(profile ? 'products' : 'wizard')}>
            <span className="font-display text-xl font-bold tracking-tighter uppercase text-white">
              Persona<span className="text-brand-primary">Lab</span>
            </span>
          </div>

          {/* Nav Controls */}
          <nav className="flex items-center gap-2 md:gap-4">
            {profile && (
              <>
                <button
                  onClick={() => setCurrentPage('products')}
                  className={`flex items-center gap-2 px-3 py-2.5 font-display font-black uppercase text-xs tracking-wider border-b-2 transition-all duration-300 cursor-pointer ${
                    currentPage === 'products'
                      ? 'text-brand-primary border-brand-primary'
                      : 'text-gray-400 border-transparent hover:text-white'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span className="hidden sm:inline">Suplementos</span>
                </button>
                <button
                  onClick={() => setCurrentPage('wizard')}
                  className={`flex items-center gap-2 px-3 py-2.5 font-display font-black uppercase text-xs tracking-wider border-b-2 transition-all duration-300 cursor-pointer ${
                    currentPage === 'wizard'
                      ? 'text-brand-secondary border-brand-secondary'
                      : 'text-gray-400 border-transparent hover:text-white'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span className="hidden sm:inline">Minhas Métricas</span>
                </button>
              </>
            )}

            <div className="h-6 w-[1px] bg-brand-border mx-1 hidden sm:block"></div>

            {/* Profile indicator & logout */}
            <div className="flex items-center gap-3">
              <div className="hidden md:flex flex-col text-right">
                <span className="text-xs font-semibold text-gray-300 font-sans">{name || user?.email}</span>
                <span className="text-[10px] text-brand-primary uppercase tracking-widest font-display font-black">
                  {profile ? `TDEE: ${profile.tdee} KCAL` : ''}
                </span>
              </div>
              
              {firstName && (
                <span className="text-xs font-semibold text-gray-300 font-sans md:hidden max-w-[100px] truncate">
                  {firstName}
                </span>
              )}

              <div className="w-8 h-8 rounded-full border border-brand-primary bg-[#151515] flex items-center justify-center flex-shrink-0">
                <span className="text-xs text-brand-primary uppercase font-bold">
                  {name ? name.substring(0, 2) : (user?.email ? user.email.substring(0, 2) : 'MA')}
                </span>
              </div>

              <button
                onClick={() => {
                  logout();
                  onShowToast('Sessão encerrada com sucesso.', 'info');
                }}
                className="p-2.5 text-gray-400 hover:text-brand-danger hover:bg-brand-danger/10 border border-transparent hover:border-brand-danger/20 transition-all duration-300 cursor-pointer rounded-none"
                title="Sair"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* 2. Main Work Area Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {currentPage === 'wizard' ? (
            <motion.div
              key="wizard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ProfileWizard 
                onShowToast={onShowToast} 
                onComplete={handleWizardComplete} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Products 
                onShowToast={onShowToast} 
                onNavigateToWizard={() => setCurrentPage('wizard')} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. Footer */}
      <footer className="bg-brand-bg border-t border-brand-border py-6 mt-16 px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-center text-center">
          <div className="flex flex-col items-center gap-1">
            <div className="text-brand-primary text-xs font-display font-black uppercase tracking-widest">
              © {new Date().getFullYear()} PERSONA LAB
            </div>
            <p className="text-gray-500 text-[10px] font-sans mt-1 text-center uppercase tracking-wider">
              Ciência e Bio-Otimização Esportiva. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = (message: string, type: ToastState['type']) => {
    setToast({ message, type });
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-brand-bg text-white selection:bg-brand-primary selection:text-black">
        {/* Core Auth & Navigation Router */}
        <AuthConsumerWrapper 
          authView={authView} 
          setAuthView={setAuthView} 
          onShowToast={showToast} 
        />

        {/* Global Floating Toast */}
        <AnimatePresence>
          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </AuthProvider>
  );
}

// Inner helper to access useAuth inside AuthProvider context safely
const AuthConsumerWrapper: React.FC<{
  authView: 'login' | 'register';
  setAuthView: (view: 'login' | 'register') => void;
  onShowToast: (msg: string, type: ToastState['type']) => void;
}> = ({ authView, setAuthView, onShowToast }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center">
        <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-brand-primary/10 border-t-brand-primary animate-spin" />
          <Dumbbell className="w-6 h-6 text-brand-primary animate-pulse" />
        </div>
        <p className="text-xs uppercase font-display font-bold tracking-widest text-brand-primary animate-pulse">
          Inicializando PersonaLab...
        </p>
      </div>
    );
  }

  if (!user) {
    return authView === 'login' ? (
      <Login 
        onNavigateToRegister={() => setAuthView('register')} 
        onShowToast={onShowToast} 
      />
    ) : (
      <Register 
        onNavigateToLogin={() => setAuthView('login')} 
        onShowToast={onShowToast} 
      />
    );
  }

  return <NavigationAndPages onShowToast={onShowToast} />;
};
