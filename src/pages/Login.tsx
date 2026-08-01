import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Mail, Lock, Dumbbell } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onNavigateToRegister: () => void;
  onShowToast: (msg: string, type: 'success' | 'error') => void;
}

export const Login: React.FC<LoginProps> = ({ onNavigateToRegister, onShowToast }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await login(email, password);
      onShowToast('Bem-vindo de volta ao PersonaLab!', 'success');
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login. Verifique seus dados.');
      onShowToast(err.message || 'Erro ao realizar login.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    if (!email) {
      onShowToast('Digite seu e-mail para recuperar a senha.', 'error');
      return;
    }
    onShowToast(`Link de recuperação enviado para: ${email}`, 'success');
  };

  const handleSocialLogin = (platform: string) => {
    onShowToast(`Conectando com ${platform}... (Estrutura de autenticação integrada)`, 'success');
  };

  return (
    <div className="min-h-screen flex items-stretch bg-brand-bg text-white overflow-hidden">
      {/* Left Column: Authentic Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 z-10">
        <div className="w-full max-w-md flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex justify-start text-brand-primary">
              <span className="font-display text-2xl font-bold tracking-tighter uppercase text-white">Persona<span className="text-brand-primary">Lab</span></span>
            </div>
            <h1 className="text-3xl font-display font-bold tracking-tight mt-4">SEJA BEM-VINDO</h1>
            <p className="text-gray-400 text-sm">Insira seus dados para acessar sua plataforma de suplementação.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="E-mail de Acesso"
              type="email"
              placeholder="seuemail@exemplo.com"
              icon={<Mail className="w-5 h-5 text-gray-500" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />

            <div className="flex flex-col gap-1.5">
              <Input
                label="Senha de Segurança"
                type="password"
                placeholder="••••••••"
                icon={<Lock className="w-5 h-5 text-gray-500" />}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-right text-xs text-brand-secondary hover:text-brand-primary transition-colors mt-1 font-display self-end"
              >
                Esqueci minha senha
              </button>
            </div>

            {error && (
              <p className="text-xs text-brand-danger font-medium mt-1 p-3 bg-brand-danger/10 border-l-2 border-brand-danger rounded-none">
                {error}
              </p>
            )}

            <Button type="submit" variant="primary" className="w-full mt-2" isLoading={loading}>
              Entrar na Plataforma
            </Button>
          </form>

          {/* Social Logins */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="h-[1px] bg-brand-border flex-grow"></div>
              <span className="text-xs text-gray-500 uppercase tracking-wider font-display font-semibold">Ou conecte-se com</span>
              <div className="h-[1px] bg-brand-border flex-grow"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleSocialLogin('Google')}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-brand-surface hover:bg-zinc-800 border border-brand-border rounded-md text-sm font-semibold transition-all duration-300 cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5.04c1.74 0 3.3.6 4.53 1.77l3.39-3.39C17.88 1.48 15.15.5 12 .5c-4.8 0-8.9 2.7-10.9 6.64l3.77 2.92C5.78 7.23 8.63 5.04 12 5.04z" />
                  <path fill="#4285F4" d="M23.5 12.25c0-.84-.07-1.65-.21-2.44H12v4.61h6.47c-.28 1.46-1.11 2.69-2.35 3.52v2.92h3.78c2.21-2.03 3.6-5.02 3.6-8.61z" />
                  <path fill="#FBBC05" d="M4.87 14.94l-3.77 2.92C3.1 21.8 7.2 24.5 12 24.5c3.15 0 5.8-1.04 7.73-2.84l-3.78-2.92c-1.11.75-2.52 1.2-3.95 1.2-3.37 0-6.22-2.19-7.13-5z" />
                  <path fill="#34A853" d="M1.1 9.06l3.77 2.92c.91-2.81 3.76-5 7.13-5 1.43 0 2.73.43 3.78 1.15l2.84-2.84C16.69 3.58 14.49 2.5 12 2.5c-4.8 0-8.9 2.7-10.9 6.56z" />
                </svg>
                Google
              </button>
              <button
                onClick={() => handleSocialLogin('Apple')}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-brand-surface hover:bg-zinc-800 border border-brand-border rounded-md text-sm font-semibold transition-all duration-300 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.57 2.95-1.39z" />
                </svg>
                Apple
              </button>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500">
            Não possui conta?{' '}
            <button
              onClick={onNavigateToRegister}
              className="text-brand-primary font-bold hover:underline bg-transparent border-none cursor-pointer"
            >
              Criar conta gratuita
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Premium Hero Dark Sports Graphic */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#111111] overflow-hidden items-center justify-center">
        {/* Abstract futuristic grid and neon glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 via-brand-bg to-brand-secondary/10 opacity-60 z-0"></div>
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-brand-primary/10 rounded-full filter blur-[120px] mix-blend-screen animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-brand-secondary/10 rounded-full filter blur-[120px] mix-blend-screen animate-pulse"></div>
        
        {/* Large sporty title overlay */}
        <div className="relative z-10 p-12 text-center flex flex-col gap-6 max-w-lg">
          <div className="inline-block self-center px-4 py-1.5 border border-brand-primary/20 bg-brand-primary/5 text-brand-primary text-xs uppercase tracking-widest font-display font-black rounded-none">
            Personalização de Bio-Otimização
          </div>
          <h2 className="text-5xl font-display font-bold leading-none tracking-tight">
            POTENCIALIZE SUA <span className="text-brand-primary">PERFORMANCE</span>
          </h2>
          <p className="text-gray-300 font-sans text-sm leading-relaxed">
            Mapeie suas métricas biológicas reais e receba uma combinação estratégica de suplementos projetada para acelerar seus objetivos.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-8 border-t border-brand-border pt-8 text-left">
            <div>
              <p className="text-2xl font-display font-bold text-brand-primary">100%</p>
              <p className="text-xs text-gray-500 uppercase font-semibold">Científico</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-brand-secondary">AI</p>
              <p className="text-xs text-gray-500 uppercase font-semibold">Otimizado</p>
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-brand-accent">0%</p>
              <p className="text-xs text-gray-500 uppercase font-semibold">Aditivos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
