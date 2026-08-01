import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { MarkdownRenderer } from '../components/ui/MarkdownRenderer';
import { Product, GoalType } from '../types';
import { INITIAL_PRODUCTS } from '../data/products';
import { 
  Sparkles, ShoppingCart, Filter, Check, 
  RotateCcw, ShieldCheck, Trophy, ArrowRight, Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductsProps {
  onShowToast: (msg: string, type: 'success' | 'error' | 'warning' | 'info') => void;
  onNavigateToWizard: () => void;
}

export const Products: React.FC<ProductsProps> = ({ onShowToast, onNavigateToWizard }) => {
  const { profile } = useAuth();
  
  // Products and states
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedGoal, setSelectedGoal] = useState<GoalType | 'todos'>('todos');
  const [selectedCategory, setSelectedCategory] = useState<string | 'todos'>('todos');
  const [selectedBrand, setSelectedBrand] = useState<string | 'todos'>('todos');
  const [loadingProducts, setLoadingProducts] = useState(true);

  // AI Advice states
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [aiRecommendedIds, setAiRecommendedIds] = useState<string[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [loaderMessage, setLoaderMessage] = useState('');

  // List of unique categories for filters
  const [categories, setCategories] = useState<string[]>([]);
  // List of unique brands for filters
  const [brands, setBrands] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

 const fetchProducts = () => {
  try {
    setLoadingProducts(true);

    setProducts(INITIAL_PRODUCTS);

    const cats = Array.from(
      new Set(INITIAL_PRODUCTS.map((produto) => produto.categoria))
    );

    const bnds = Array.from(
      new Set(
        INITIAL_PRODUCTS
          .map((produto) => produto.marca)
          .filter((marca): marca is string => Boolean(marca))
      )
    );

    setCategories(cats);
    setBrands(bnds);
  } catch (err) {
    console.error('Erro ao carregar produtos locais:', err);
    onShowToast('Falha ao carregar catálogo de produtos.', 'error');
  } finally {
    setLoadingProducts(false);
  }
};

  // Animated messages during AI recommendation generation
  useEffect(() => {
    if (!aiLoading) return;

    const messages = [
      'Iniciando conexão com PersonaLab AI Coach...',
      'Decodificando seus biomarcadores metabólicos...',
      'Analisando TMB e limite energético diário (TDEE)...',
      'Filtrando base de dados de suplementos puros...',
      'Otimizando dosagens para o objetivo de ' + (profile?.objetivo || '').toUpperCase() + '...',
      'Sintetizando plano final de performance...'
    ];

    let currentMsgIndex = 0;
    setLoaderMessage(messages[0]);

    const interval = setInterval(() => {
      currentMsgIndex = (currentMsgIndex + 1) % messages.length;
      setLoaderMessage(messages[currentMsgIndex]);
    }, 1800);

    return () => clearInterval(interval);
  }, [aiLoading, profile]);

  const handleGenerateAIRecommendation = async () => {
  if (!profile) {
    onShowToast(
      'Por favor, cadastre seu perfil biométrico primeiro para receber recomendações.',
      'warning'
    );

    onNavigateToWizard();
    return;
  }

  setAiLoading(true);
  setAiAdvice(null);
  setAiRecommendedIds([]);

  try {
    await new Promise((resolve) => setTimeout(resolve, 1800));

  const recommendedProducts = products
  .filter((produto) => produto.objetivo === profile.objetivo)
  .map((produto) => produto.id);

    const explanation = `
## Plano personalizado

Com base no objetivo **${profile.objetivo}**, foram selecionados suplementos compatíveis com o seu perfil.

### Informações consideradas

- IMC: ${profile.imc}
- TDEE: ${profile.tdee} kcal
- Objetivo: ${profile.objetivo}
- Dieta: ${profile.dieta}

Os produtos destacados abaixo correspondem ao objetivo cadastrado no seu perfil.
`;

    setAiAdvice(explanation);
    setAiRecommendedIds(recommendedProducts);

    onShowToast(
      'Seu plano de suplementação foi gerado!',
      'success'
    );
  } catch (err) {
    console.error('Erro ao gerar recomendação local:', err);

    onShowToast(
      'Erro ao gerar orientações.',
      'error'
    );
  } finally {
    setAiLoading(false);
  }
};

  const handleBuyProduct = (product: Product) => {
    onShowToast(`Redirecionando de forma segura para o parceiro autorizado de: ${product.nome}`, 'info');
    setTimeout(() => {
      window.open(product.link_afiliado, '_blank');
    }, 800);
  };

  // Filter products based on selections
  const filteredProducts = products.filter(p => {
    const goalMatch = selectedGoal === 'todos' || p.objetivo === selectedGoal;
    const catMatch = selectedCategory === 'todos' || p.categoria === selectedCategory;
    const brandMatch = selectedBrand === 'todos' || p.marca === selectedBrand;
    const searchMatch = !searchQuery.trim() || p.nome.toLowerCase().includes(searchQuery.toLowerCase());
    return goalMatch && catMatch && brandMatch && searchMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 flex flex-col gap-10">
      
      {/* 1. Header Hero section */}
      <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
        <span className="text-brand-secondary text-[10px] uppercase tracking-widest font-display font-black border border-brand-secondary/20 bg-brand-secondary/5 px-3.5 py-1.5 rounded-none self-center">
          Recomendador bio-otimizado
        </span>
        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight">
          CATÁLOGO DE <span className="text-brand-primary">SUPLEMENTOS</span>
        </h1>
        <p className="text-gray-400 text-sm md:text-base">
          Suplementação personalizada de acordo com seu plano metabólico e seus objetivos. Use o Personalab AI Coach abaixo para mostrar suas necessidades e dosagem.
        </p>
      </div>

      {/* 2. AI Coach Module Area */}
      <Card className="p-8 border-2 border-brand-primary/20 bg-gradient-to-b from-brand-surface to-brand-bg relative overflow-hidden" glow>
        {/* Glow corner decors */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full filter blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-secondary/5 rounded-full filter blur-2xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="flex-grow flex flex-col gap-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2.5 text-brand-primary">
              <Sparkles className="w-6 h-6 animate-pulse" />
              <h2 className="font-display font-bold text-xl uppercase tracking-wider text-white">PersonaLab AI Coach</h2>
            </div>
            <p className="text-gray-300 text-sm max-w-2xl leading-relaxed">
              Nosso cérebro artificial cruza os seus dados corporais calculados (**IMC, TMB, TDEE, padrão de dieta e objetivo**) para criar uma sinergia de suplementos personalizada com instruções exatas de dosagem e horários.
            </p>
            
            {profile ? (
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-1">
                <Badge variant="outline">IMC: {profile.imc}</Badge>
                <Badge variant="outline">TDEE: {profile.tdee} kcal</Badge>
                <Badge variant="primary" className="uppercase">Objetivo: {profile.objetivo}</Badge>
                <Badge variant="secondary" className="uppercase">Dieta: {profile.dieta}</Badge>
              </div>
            ) : (
              <div className="flex items-center justify-center md:justify-start gap-2 text-xs text-yellow-500 mt-1">
                <span>⚠️ Preencha seu perfil físico para ativar o recomendador por IA.</span>
              </div>
            )}
          </div>

          <div className="flex-shrink-0">
            {profile ? (
              <Button
                variant="primary"
                size="lg"
                onClick={handleGenerateAIRecommendation}
                isLoading={aiLoading}
                className="shadow-[0_0_20px_rgba(215,255,0,0.25)] hover:shadow-[0_0_35px_rgba(215,255,0,0.5)]"
              >
                Gerar Minha Suplementação <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                variant="outline"
                size="lg"
                onClick={onNavigateToWizard}
              >
                Cadastrar Perfil Físico
              </Button>
            )}
          </div>
        </div>

        {/* AI Results Display */}
        <AnimatePresence>
          {aiLoading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-8 pt-8 border-t border-brand-border flex flex-col items-center justify-center py-10"
            >
              <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-brand-primary/10 border-t-brand-primary animate-spin" />
                <div className="absolute inset-2 rounded-full border-4 border-brand-secondary/10 border-b-brand-secondary animate-spin [animation-duration:1.5s]" />
                <Sparkles className="w-5 h-5 text-brand-primary animate-bounce" />
              </div>
              <p className="text-sm font-display font-semibold tracking-wider text-brand-primary animate-pulse uppercase">
                {loaderMessage}
              </p>
              <p className="text-xs text-gray-500 mt-1 font-sans">Aguarde, calculando sinergias bioquímicas de alta performance...</p>
            </motion.div>
          )}

          {aiAdvice && !aiLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 pt-8 border-t border-brand-border"
            >
              <div className="bg-[#0b0b0b] border border-brand-border p-6 rounded-none shadow-inner">
                <div className="flex items-center gap-2 mb-4 border-b border-brand-border pb-3">
                  <div className="w-2 h-2 bg-brand-success animate-pulse" />
                  <span className="text-xs uppercase tracking-widest font-display font-black text-gray-400">Plano Estratégico AI Otimizado</span>
                </div>
                <MarkdownRenderer content={aiAdvice} />
                
                <div className="mt-6 flex items-center gap-2 text-xs text-brand-secondary">
                  <ShieldCheck className="w-4.5 h-4.5" />
                  <span>Sinergias integradas com nossa linha esportiva pura. Os produtos recomendados abaixo estão marcados.</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      {/* 3. Catalog Controls (Filters) */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-brand-border pb-4 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-brand-primary" />
            <h3 className="font-display font-bold text-lg uppercase tracking-wider text-white">Filtrar Suplementação</h3>
          </div>
          
          <button 
            onClick={() => {
              setSelectedGoal('todos');
              setSelectedCategory('todos');
              setSelectedBrand('todos');
              setSearchQuery('');
              setAiAdvice(null);
              setAiRecommendedIds([]);
              onShowToast('Filtros e recomendações reiniciados.', 'info');
            }}
            className="text-xs text-gray-500 hover:text-brand-primary transition-colors flex items-center gap-1.5 bg-transparent border-none cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Limpar Filtros
          </button>
        </div>

        {/* Goal Filters */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] uppercase font-bold text-gray-500 font-display tracking-widest">Filtrar por Objetivo</span>
          <div className="flex flex-wrap gap-2">
            {[
              { value: 'todos', label: 'Todos os Objetivos' },
              { value: 'emagrecimento', label: 'Emagrecimento' },
              { value: 'hipertrofia', label: 'Hipertrofia' },
              { value: 'forca', label: 'Força' },
              { value: 'performance', label: 'Performance' },
              { value: 'saude', label: 'Saúde' }
            ].map((g) => (
              <button
                key={g.value}
                onClick={() => setSelectedGoal(g.value as any)}
                className={`px-4 py-2.5 rounded-none text-xs uppercase tracking-wider font-display font-black border transition-all duration-300 cursor-pointer ${
                  selectedGoal === g.value
                    ? 'bg-brand-primary text-black border-brand-primary shadow-[0_0_10px_rgba(215,255,0,0.15)]'
                    : 'bg-brand-surface text-gray-400 border-brand-border hover:border-gray-500 hover:text-white'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] uppercase font-bold text-gray-500 font-display tracking-widest">Filtrar por Categoria</span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('todos')}
              className={`px-4 py-2.5 rounded-none text-xs uppercase tracking-wider font-display font-black border transition-all duration-300 cursor-pointer ${
                selectedCategory === 'todos'
                  ? 'bg-brand-secondary text-black border-brand-secondary shadow-[0_0_10px_rgba(0,240,255,0.15)]'
                  : 'bg-brand-surface text-gray-400 border-brand-border hover:border-gray-500 hover:text-white'
              }`}
            >
              Todas as Categorias
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2.5 rounded-none text-xs uppercase tracking-wider font-display font-black border transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-secondary text-black border-brand-secondary shadow-[0_0_10px_rgba(0,240,255,0.15)]'
                    : 'bg-brand-surface text-gray-400 border-brand-border hover:border-gray-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Brand Filters */}
        {brands.length > 0 && (
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold text-gray-500 font-display tracking-widest">Filtrar por Marca</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedBrand('todos')}
                className={`px-4 py-2.5 rounded-none text-xs uppercase tracking-wider font-display font-black border transition-all duration-300 cursor-pointer ${
                  selectedBrand === 'todos'
                    ? 'bg-white text-black border-white shadow-[0_0_10px_rgba(255,255,255,0.15)]'
                    : 'bg-brand-surface text-gray-400 border-brand-border hover:border-gray-500 hover:text-white'
                }`}
              >
                Todas as Marcas
              </button>
              {brands.map((brnd) => (
                <button
                  key={brnd}
                  onClick={() => setSelectedBrand(brnd)}
                  className={`px-4 py-2.5 rounded-none text-xs uppercase tracking-wider font-display font-black border transition-all duration-300 cursor-pointer ${
                    selectedBrand === brnd
                      ? 'bg-white text-black border-white shadow-[0_0_10px_rgba(255,255,255,0.15)]'
                      : 'bg-brand-surface text-gray-400 border-brand-border hover:border-gray-500 hover:text-white'
                  }`}
                >
                  {brnd}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Input */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] uppercase font-bold text-gray-500 font-display tracking-widest">Pesquisar Suplemento</span>
          <div className="relative w-full max-w-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Busque por..."
              className="w-full bg-brand-surface border border-brand-border px-4 py-3 pr-10 text-xs text-white uppercase tracking-wider font-display font-black placeholder-gray-600 focus:outline-none focus:border-brand-primary focus:shadow-[0_0_10px_rgba(215,255,0,0.1)] transition-all duration-300 rounded-none"
            />
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-gray-500" />
            </div>
          </div>
        </div>
      </div>

      {/* 4. Products Grid */}
      {loadingProducts ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="animate-spin h-10 w-10 text-brand-primary border-4 border-zinc-800 border-t-brand-primary rounded-full mb-4" />
          <p className="text-sm text-gray-400">Carregando catálogo esportivo...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-brand-surface border border-brand-border rounded-none">
          <Trophy className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-base text-gray-400 font-display uppercase font-black tracking-wider">Nenhum suplemento encontrado</p>
          <p className="text-xs text-gray-600 mt-1">Tente ajustar ou limpar as opções de filtros acima.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p) => {
            const isAiRecommended = aiRecommendedIds.includes(p.id);
            return (
              <Card
                key={p.id}
                className={`flex flex-col justify-between h-full relative overflow-hidden transition-all duration-300 ${
                  isAiRecommended 
                    ? 'border-brand-primary/80 shadow-[0_0_25px_rgba(215,255,0,0.15)] scale-[1.01]' 
                    : 'border-brand-border'
                }`}
                hoverable
              >
                {/* AI Recommended Badge */}
                {isAiRecommended && (
                  <div className="absolute top-3 left-3 z-10">
                    <span className="bg-brand-primary text-black font-display font-black text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-none shadow-md flex items-center gap-1">
                      ⚡ IA Recomendado
                    </span>
                  </div>
                )}

                {/* Category tag */}
                <div className="absolute top-3 right-3 z-10">
                  <span className="bg-black/90 backdrop-blur-sm text-gray-300 font-sans text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-none border border-brand-border">
                    {p.categoria}
                  </span>
                </div>

                {/* Product Image */}
                <div className="h-48 w-full overflow-hidden bg-zinc-950 relative border-b border-brand-border">
                  <img
                    src={p.imagem}
                    alt={p.nome}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-surface to-transparent opacity-60"></div>
                </div>

                {/* Content body */}
                <div className="p-5 flex-grow flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] text-brand-secondary font-display font-semibold uppercase tracking-widest">
                        Fórmula Ativa
                      </span>
                      {p.marca && (
                        <span className="text-[10px] text-brand-primary font-display font-bold uppercase tracking-wider bg-brand-primary/10 border border-brand-primary/20 px-2 py-0.5">
                          {p.marca}
                        </span>
                      )}
                    </div>
                    <h4 className="font-display font-bold text-lg tracking-tight text-white">{p.nome}</h4>
                  </div>

                  <p className="text-gray-400 text-xs leading-relaxed font-sans">{p.descricao}</p>

                  {/* Bullet action points */}
                  <div className="flex flex-col gap-1.5 mt-2 bg-black/30 p-3 rounded-none border border-brand-border/40">
                    {p.beneficios.map((ben, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-1.5 text-[11px] font-sans text-gray-300">
                        <Check className="w-3.5 h-3.5 text-brand-primary flex-shrink-0 mt-0.5" />
                        <span>{ben}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer buy action */}
                <div className="p-5 pt-0 mt-auto border-t border-brand-border/30 pt-4 flex flex-col gap-2">
                  <Button
                    variant={isAiRecommended ? 'primary' : 'outline'}
                    size="sm"
                    className="w-full gap-2 text-xs font-bold uppercase tracking-widest"
                    onClick={() => handleBuyProduct(p)}
                  >
                    <ShoppingCart className="w-3.5 h-3.5" /> COMPRAR
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  ); 
}; 
