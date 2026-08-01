import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { calculateIMC, calculateTMB, calculateTDEE } from '../utils/calculations';
import { SexType, ActivityType, GoalType, DietType, Profile } from '../types';
import { 
  User, Dumbbell, ChevronRight, ChevronLeft, Save, 
  Activity, Award, Heart, Shield, Flame, Apple, Mars, Venus, Dna, Zap 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProfileWizardProps {
  onShowToast: (msg: string, type: 'success' | 'error') => void;
  onComplete: () => void;
}

export const ProfileWizard: React.FC<ProfileWizardProps> = ({ onShowToast, onComplete }) => {
  const { profile, updateProfile, loading, name, setName } = useAuth();
  
  // Form step state (1 to 4)
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  // Wizard fields state (prefilled from existing profile if available)
  const [sexo, setSexo] = useState<SexType>(profile?.sexo || 'M');
  const [idade, setIdade] = useState<string>(profile?.idade ? String(profile.idade) : '25');
  const [altura, setAltura] = useState<string>(profile?.altura ? String(profile.altura) : '1.75');
  const [peso, setPeso] = useState<string>(profile?.peso ? String(profile.peso) : '80');
  const [atividade, setAtividade] = useState<ActivityType>(profile?.atividade || 'moderado');
  const [objetivo, setObjetivo] = useState<GoalType>(profile?.objetivo || 'hipertrofia');
  const [dieta, setDieta] = useState<DietType>(profile?.dieta || 'onivoro');
  const [gordura, setGordura] = useState<string>(profile?.gordura ? String(profile.gordura) : '');

  // Live calculation results
  const [liveIMC, setLiveIMC] = useState(0);
  const [liveTMB, setLiveTMB] = useState(0);
  const [liveTDEE, setLiveTDEE] = useState(0);

  // Recalculate metrics on the fly whenever biometrics change
  useEffect(() => {
    const p = Number(peso);
    const a = Number(altura);
    const i = Number(idade);

    if (p > 0 && a > 0) {
      const imc = calculateIMC(p, a);
      setLiveIMC(imc);

      if (i > 0) {
        const tmb = calculateTMB(p, a, i, sexo);
        setLiveTMB(tmb);
        
        const tdee = calculateTDEE(tmb, atividade);
        setLiveTDEE(tdee);
      }
    }
  }, [sexo, idade, altura, peso, atividade]);

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSave = async () => {
    const p = Number(peso);
    const a = Number(altura);
    const i = Number(idade);
    const g = gordura ? Number(gordura) : undefined;

    if (!p || !a || !i) {
      onShowToast('Por favor, preencha todos os campos obrigatórios.', 'error');
      return;
    }

    try {
      await updateProfile({
        sexo,
        idade: i,
        altura: a,
        peso: p,
        atividade,
        objetivo,
        dieta,
        gordura: g,
        imc: liveIMC,
        tmb: liveTMB,
        tdee: liveTDEE
      });
      onShowToast('Perfil e métricas biológicas salvas com sucesso!', 'success');
      onComplete();
    } catch (err: any) {
      onShowToast(err.message || 'Erro ao salvar perfil.', 'error');
    }
  };

  const getIMCLevel = (val: number) => {
    if (val < 18.5) return { text: 'Abaixo do peso', color: 'text-yellow-400' };
    if (val < 25) return { text: 'Peso normal', color: 'text-brand-success' };
    if (val < 30) return { text: 'Sobrepeso', color: 'text-brand-accent' };
    return { text: 'Obesidade', color: 'text-brand-danger' };
  };

  const imcLevel = getIMCLevel(liveIMC);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      {/* Top Banner */}
      <div className="mb-10 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold">VAMOS COMEÇAR O SEU PERFIL</h1>
          <p className="text-gray-400 text-sm mt-1">Insira seus dados metabólicos essenciais para mapear os suplementos ideais para seu corpo.</p>
        </div>

        {/* Dynamic Progress indicator */}
        <div className="flex flex-col items-center md:items-end gap-1.5 min-w-[200px]">
          <span className="text-xs text-gray-500 uppercase tracking-widest font-display font-semibold">
            Etapa {step} de {totalSteps} — {((step / totalSteps) * 100).toFixed(0)}%
          </span>
          <div className="w-full h-2.5 bg-brand-surface rounded-full overflow-hidden border border-brand-border">
            <motion.div 
              className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary"
              initial={{ width: '25%' }}
              animate={{ width: `${(step / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      {/* Main Grid: Form wizard + calculations summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Steps (progressive disclosure) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <Card className="p-8 border-2 border-brand-border">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-col gap-2">
                    <Input
                      label="Seu nome ou apelido"
                      placeholder="Digite seu nome ou apelido"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div>
                    <h2 className="text-xl font-display font-bold text-white mb-1 uppercase">Etapa 1: Características Biológicas</h2>
                    <p className="text-gray-400 text-xs">Precisamos de suas informações fisiológicas de partida para calcular seu metabolismo.</p>
                  </div>

                  {/* Biological Sex Selection */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase font-semibold tracking-wider text-gray-400 font-display">Sexo Biológico</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setSexo('M')}
                        className={`flex flex-col items-center gap-3 py-4 border rounded-md font-display font-black uppercase text-xs transition-all duration-300 cursor-pointer ${
                          sexo === 'M'
                            ? 'border-brand-primary bg-brand-primary/5 text-brand-primary shadow-[0_0_15px_rgba(215,255,0,0.1)]'
                            : 'border-brand-border bg-brand-surface hover:border-gray-500 text-gray-400'
                        }`}
                      >
                        <Mars className="w-6 h-6 mb-1" />
                        <div className="flex items-center gap-2">
                          <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${sexo === 'M' ? 'border-brand-primary' : 'border-gray-600'}`}>
                            {sexo === 'M' && <div className="w-2 h-2 rounded-full bg-brand-primary"></div>}
                          </div>
                          <span>MASCULINO</span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSexo('F')}
                        className={`flex flex-col items-center gap-3 py-4 border rounded-md font-display font-black uppercase text-xs transition-all duration-300 cursor-pointer ${
                          sexo === 'F'
                            ? 'border-brand-secondary bg-brand-secondary/5 text-brand-secondary shadow-[0_0_15px_rgba(0,240,255,0.1)]'
                            : 'border-brand-border bg-brand-surface hover:border-gray-500 text-gray-400'
                        }`}
                      >
                        <Venus className="w-6 h-6 mb-1" />
                        <div className="flex items-center gap-2">
                          <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${sexo === 'F' ? 'border-brand-secondary' : 'border-gray-600'}`}>
                            {sexo === 'F' && <div className="w-2 h-2 rounded-full bg-brand-secondary"></div>}
                          </div>
                          <span>FEMININO</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <Input
                      label="Idade (anos)"
                      type="number"
                      placeholder="Ex: 25"
                      min="1"
                      max="120"
                      value={idade}
                      onChange={(e) => setIdade(e.target.value)}
                    />
                    <Input
                      label="Altura (metros)"
                      type="number"
                      step="0.01"
                      placeholder="Ex: 1.75"
                      value={altura}
                      onChange={(e) => setAltura(e.target.value)}
                    />
                    <Input
                      label="Peso (kg)"
                      type="number"
                      step="0.1"
                      placeholder="Ex: 80"
                      value={peso}
                      onChange={(e) => setPeso(e.target.value)}
                    />
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  <div>
                    <h2 className="text-xl font-display font-bold text-white mb-1 uppercase">Etapa 2: Frequência de Treino</h2>
                    <p className="text-gray-400 text-xs">O seu nível de atividade física determina o multiplicador calórico diário (TDEE).</p>
                  </div>

                  <div className="flex flex-col gap-3">
                    {[
                      { value: 'sedentario', label: '1-2 vezes por semana', desc: 'Atividades leves de rotina ou treinos ocasionais.' },
                      { value: 'moderado', label: '3-5 vezes por semana', desc: 'Atividade física moderada. Treino regular e musculação.' },
                      { value: 'ativo', label: '6-7 vezes por semana', desc: 'Atividade física intensa. Praticante de esporte sério diário.' },
                      { value: 'atleta', label: 'Atleta', desc: 'Atividade física de alta performance.' }
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setAtividade(opt.value as ActivityType)}
                        className={`flex justify-between items-center p-4 border rounded-md text-left transition-all duration-300 cursor-pointer ${
                          atividade === opt.value
                            ? 'border-brand-primary bg-brand-primary/5 text-white'
                            : 'border-brand-border bg-brand-surface hover:border-gray-500 text-gray-400'
                        }`}
                      >
                        <div>
                          <p className="font-display font-semibold text-sm uppercase tracking-wide text-white">{opt.label}</p>
                          <p className="text-xs text-gray-500 font-sans mt-0.5">{opt.desc}</p>
                        </div>
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${atividade === opt.value ? 'border-brand-primary' : 'border-gray-600'}`}>
                          {atividade === opt.value && <div className="w-2 h-2 rounded-full bg-brand-primary"></div>}
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  <div>
                    <h2 className="text-xl font-display font-bold text-white mb-1 uppercase">Etapa 3: Objetivo Principal</h2>
                    <p className="text-gray-400 text-xs">O pilar central que orientará toda a estratégia de recomendação de suplementos.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { value: 'emagrecimento', label: 'Emagrecimento', icon: <Flame className="w-5 h-5" />, desc: 'Otimização metabólica para queima lipídica preservando massa muscular.' },
                      { value: 'hipertrofia', label: 'Hipertrofia', icon: <Dumbbell className="w-5 h-5" />, desc: 'Síntese proteica otimizada e balanço nitrogenado positivo.' },
                      { value: 'forca', label: 'Força & Carga', icon: <Award className="w-5 h-5" />, desc: 'Aumento de carga, recrutamento neuromuscular e potência muscular.' },
                      { value: 'performance', label: 'Performance', icon: <Activity className="w-5 h-5" />, desc: 'Otimização do limiar de fadiga e energia explosiva contínua.' },
                      { value: 'saude', label: 'Saúde & Longevidade', icon: <Heart className="w-5 h-5" />, desc: 'Fortalecimento imunológico, regulação do sono e longevidade sistêmica.' }
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setObjetivo(opt.value as GoalType)}
                        className={`flex flex-col gap-3 p-5 border rounded-md text-left transition-all duration-300 cursor-pointer ${
                          objetivo === opt.value
                            ? 'border-brand-primary bg-brand-primary/5 shadow-[0_0_20px_rgba(215,255,0,0.05)]'
                            : 'border-brand-border bg-brand-surface hover:border-gray-500'
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <div className={`p-2 rounded-md ${objetivo === opt.value ? 'bg-brand-primary text-black' : 'bg-zinc-800 text-gray-400'}`}>
                            {opt.icon}
                          </div>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${objetivo === opt.value ? 'border-brand-primary' : 'border-gray-600'}`}>
                            {objetivo === opt.value && <div className="w-2 h-2 rounded-full bg-brand-primary"></div>}
                          </div>
                        </div>
                        <div>
                          <p className="font-display font-bold text-sm uppercase tracking-wide text-white">{opt.label}</p>
                          <p className="text-xs text-gray-400 mt-1 leading-relaxed">{opt.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  <div>
                    <h2 className="text-xl font-display font-bold text-white mb-1 uppercase">Etapa 4: Dieta & Composição Corporal</h2>
                    <p className="text-gray-400 text-xs">Campos finais para calibrar seus macronutrientes e taxas metabólicas específicas.</p>
                  </div>

                  <Select
                    label="Padrão de Dieta"
                    value={dieta}
                    onChange={(e) => setDieta(e.target.value as DietType)}
                    options={[
                      { value: 'onivoro', label: 'Onívoro (consome tudo)' },
                      { value: 'vegetariano', label: 'Vegetariano (sem carnes)' },
                      { value: 'vegano', label: 'Vegano (100% à base de plantas)' },
                      { value: 'cetogenica', label: 'Cetogênica (baixo carboidrato / alta gordura)' },
                      { value: 'outro', label: 'Outro padrão dietético' }
                    ]}
                    icon={<Apple className="w-5 h-5 text-gray-500" />}
                  />

                  <Input
                    label="Percentual de Gordura Corporal (Opcional %)"
                    type="number"
                    placeholder="Ex: 15"
                    min="1"
                    max="80"
                    value={gordura}
                    onChange={(e) => setGordura(e.target.value)}
                  />

                  <div className="bg-brand-surface/50 border border-brand-border p-4 rounded-md flex items-start gap-3">
                    <Dna className="w-5 h-5 text-brand-secondary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-300 font-display">Tudo Pronto!</p>
                      <p className="text-[11px] text-gray-400 font-sans leading-relaxed mt-0.5">Ao concluir, nossa inteligência artificial processará suas métricas para recomendar os melhores suplementos.</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-brand-border">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrev}
                disabled={step === 1 || loading}
                className="gap-2"
              >
                <ChevronLeft className="w-4 h-4" /> Voltar
              </Button>

              {step < totalSteps ? (
                <Button
                  type="button"
                  variant="primary"
                  onClick={handleNext}
                  className="gap-2"
                >
                  Continuar <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="primary"
                  onClick={handleSave}
                  isLoading={loading}
                  className="gap-2 shadow-[0_0_20px_rgba(215,255,0,0.2)] hover:shadow-[0_0_30px_rgba(215,255,0,0.4)]"
                >
                  Concluir <Zap className="w-4 h-4" />
                </Button>
              )}
            </div>
          </Card>
        </div>

        {/* Right Column: Calculations Sidebar (immediate feedback & similarity region) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Card className="p-6 border border-brand-border bg-brand-surface relative overflow-hidden" glow>
            {/* Header decor */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-primary to-brand-secondary"></div>
            
            <h3 className="text-lg font-display font-bold tracking-tight text-white mb-6 uppercase flex items-center gap-2">
              <Activity className="w-5 h-5 text-brand-primary" /> MÓDULO DE BIO-MÉTRICAS
            </h3>

            <div className="flex flex-col gap-6">
              {/* Metric 1: IMC */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-end">
                  <span className="text-xs uppercase font-semibold tracking-wider text-gray-400 font-display">IMC (Massa Corporal)</span>
                  <span className="font-display font-bold text-lg text-white">
                    {liveIMC > 0 ? liveIMC.toFixed(1) : '--'}
                  </span>
                </div>
                <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden border border-brand-border relative">
                  {liveIMC > 0 && (
                    <motion.div
                      className="h-full bg-brand-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((liveIMC / 40) * 100, 100)}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  )}
                </div>
                {liveIMC > 0 && (
                  <p className="text-[11px] font-sans text-gray-400 mt-1">
                    Classificação:{' '}
                    <span className={`font-semibold ${imcLevel.color}`}>{imcLevel.text}</span>
                  </p>
                )}
              </div>

              {/* Metric 2: TMB */}
              <div className="flex flex-col gap-1.5 border-t border-brand-border pt-4">
                <div className="flex justify-between items-end">
                  <span className="text-xs uppercase font-semibold tracking-wider text-gray-400 font-display">TMB (Basal Mínimo)</span>
                  <span className="font-display font-bold text-lg text-brand-secondary">
                    {liveTMB > 0 ? `${liveTMB} kcal` : '--'}
                  </span>
                </div>
                <p className="text-[11px] font-sans text-gray-500 leading-relaxed">
                  Calorias que seu corpo consome em repouso absoluto apenas para manter suas funções vitais ativas.
                </p>
              </div>

              {/* Metric 3: TDEE */}
              <div className="flex flex-col gap-1.5 border-t border-brand-border pt-4 bg-brand-primary/5 p-3 rounded-lg border border-brand-primary/10">
                <div className="flex justify-between items-end">
                  <span className="text-xs uppercase font-semibold tracking-wider text-brand-primary font-display">TDEE (Gasto Total Diário)</span>
                  <span className="font-display font-bold text-xl text-brand-primary">
                    {liveTDEE > 0 ? `${liveTDEE} kcal` : '--'}
                  </span>
                </div>
                <p className="text-[11px] font-sans text-gray-400 leading-relaxed mt-1">
                  Seu gasto energético diário estimado considerando sua rotina e treinos. 
                  {liveTDEE > 0 && objetivo === 'emagrecimento' && (
                    <span className="text-brand-secondary block mt-1 font-semibold">Sugerido para déficit: {liveTDEE - 500} kcal/dia</span>
                  )}
                  {liveTDEE > 0 && objetivo === 'hipertrofia' && (
                    <span className="text-brand-primary block mt-1 font-semibold">Sugerido para superávit: {liveTDEE + 400} kcal/dia</span>
                  )}
                </p>
              </div>
            </div>

            {/* Aesthetic Pairings details */}
            <div className="mt-6 pt-6 border-t border-brand-border grid grid-cols-2 gap-4 text-left">
              <div className="bg-[#1c1c1c] p-2.5 rounded-md border border-brand-border">
                <span className="text-[10px] uppercase font-bold text-gray-500 font-display">Objetivo Atual</span>
                <span className="font-display font-bold text-xs text-white block uppercase mt-0.5">{objetivo}</span>
              </div>
              <div className="bg-[#1c1c1c] p-2.5 rounded-md border border-brand-border">
                <span className="text-[10px] uppercase font-bold text-gray-500 font-display">Dieta Ativa</span>
                <span className="font-display font-bold text-xs text-white block uppercase mt-0.5">{dieta}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
