import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Mail, Lock, Dumbbell, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface RegisterProps {
  onNavigateToLogin: () => void;
  onShowToast: (msg: string, type: 'success' | 'error') => void;
}

export const Register: React.FC<RegisterProps> = ({ onNavigateToLogin, onShowToast }) => {
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    if (password !== confirmPassword) {
      setError('As senhas informadas não coincidem.');
      return;
    }
    if (password.length < 6) {
      setError('A senha deve conter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await register(email, password);
      onShowToast('Cadastro realizado! Confirmação de e-mail enviada para validação.', 'success');
    } catch (err: any) {
      setError(err.message || 'Erro ao realizar cadastro.');
      onShowToast(err.message || 'Falha no cadastro.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-stretch bg-brand-bg text-white overflow-hidden">
      {/* Left Column: Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 z-10">
        <div className="w-full max-w-md flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex justify-start text-brand-primary">
              <span className="font-display text-2xl font-bold tracking-tighter uppercase text-white">Persona<span className="text-brand-primary">Lab</span></span>
            </div>
            <h1 className="text-3xl font-display font-bold tracking-tight mt-4">CRIE SUA CONTA</h1>
            <p className="text-gray-400 text-sm">Preencha os campos abaixo para iniciar sua jornada.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="E-mail de Cadastro"
              type="email"
              placeholder="seuemail@exemplo.com"
              icon={<Mail className="w-5 h-5 text-gray-500" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />

            <Input
              label="Senha de Acesso"
              type="password"
              placeholder="Mínimo 6 caracteres"
              icon={<Lock className="w-5 h-5 text-gray-500" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />

            <Input
              label="Confirme sua Senha"
              type="password"
              placeholder="Repita a senha de acesso"
              icon={<Lock className="w-5 h-5 text-gray-500" />}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={loading}
            />

            {error && (
              <p className="text-xs text-brand-danger font-medium mt-1 p-3 bg-brand-danger/10 border-l-2 border-brand-danger rounded-md">
                {error}
              </p>
            )}

            <div className="flex items-start gap-3 bg-brand-surface border border-brand-border rounded-md p-4 mt-2">
              <ShieldCheck className="w-6 h-6 text-brand-primary flex-shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-300 font-display">Segurança de Dados</p>
                <p className="text-[11px] text-gray-500 font-sans leading-relaxed">Seus dados e informações físicas estão protegidos sob os mais rígidos protocolos de criptografia e conformidade de privacidade.</p>
              </div>
            </div>

            <Button type="submit" variant="primary" className="w-full mt-2" isLoading={loading}>
              Criar Minha Conta
            </Button>
          </form>

          <div className="text-center text-sm text-gray-500">
            Já possui uma conta?{' '}
            <button
              onClick={onNavigateToLogin}
              className="text-brand-secondary font-bold hover:underline bg-transparent border-none cursor-pointer"
            >
              Fazer login
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Premium Hero Dark Sports Graphic */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#111111] overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary/10 via-brand-bg to-brand-primary/10 opacity-60 z-0"></div>
        <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-brand-secondary/10 rounded-full filter blur-[120px] mix-blend-screen animate-pulse"></div>
        <div className="absolute bottom-1/4 -left-1/4 w-96 h-96 bg-brand-primary/10 rounded-full filter blur-[120px] mix-blend-screen animate-pulse"></div>
        
        <div className="relative z-10 p-12 text-center flex flex-col gap-6 max-w-lg">
          <h2 className="text-5xl font-display font-bold leading-none tracking-tight">
            INDICAMOS OS MELHORES <span className="text-brand-secondary">SUPLEMENTOS</span>
          </h2>
          <p className="text-gray-300 font-sans text-sm leading-relaxed">
            Nossa inteligência artificial analisa seu peso, altura, frequência de treino e restrições dietéticas para propor a rotina e suplementação de precisão cirúrgica.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-8 border-t border-brand-border pt-8 text-left">
            <div>
              <p className="text-xl font-display font-bold text-brand-primary">Fórmula Limpa</p>
              <p className="text-xs text-gray-500 font-sans leading-snug mt-1">Recomendamos marcas premium de alta pureza e selos certificados.</p>
            </div>
            <div>
              <p className="text-xl font-display font-bold text-brand-secondary">Progresso Seguro</p>
              <p className="text-xs text-gray-500 font-sans leading-snug mt-1">Acompanhe suas metas de TDEE e TMB em tempo real conforme evolui.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
