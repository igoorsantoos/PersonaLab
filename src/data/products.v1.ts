import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // EMAGRECIMENTO
  {
    id: 'whey-protein-daily',
    nome: 'Whey Protein Daily (800g) - Growth',
    descricao: 'Proteína diária formulada com altíssimo teor de aminoácidos para apoiar o emagrecimento, promovendo saciedade prolongada e preservando a massa muscular magra em dietas de restrição calórica.',
    beneficios: [
      '22g de proteína de alto valor biológico por porção',
      'Auxilia no controle do apetite e manutenção de massa magra',
      'Rico em nutrientes essenciais com excelente digestibilidade'
    ],
    imagem: '/input_file_12.png',
    objetivo: 'emagrecimento',
    categoria: 'Proteínas',
    link_afiliado: 'https://www.gsuplementos.com.br/daily-whey-chocolate',
    marca: 'Growth'
  },
  {
    id: 'l-carnitina-emagrecimento',
    nome: 'L-Carnitina (200g) - Growth',
    descricao: 'Facilita o transporte de ácidos graxos para o interior das mitocôndrias para serem oxidados e convertidos em energia ativa, acelerando a queima de gordura e otimizando a definição corporal.',
    beneficios: [
      'Estimula a utilização de gordura corporal como fonte de energia',
      'Ajuda a poupar glicogênio muscular retardando a fadiga',
      'Fórmula 100% pura em pó de rápida absorção'
    ],
    imagem: '/input_file_5.png',
    objetivo: 'emagrecimento',
    categoria: 'Emagrecimento',
    link_afiliado: 'https://www.gsuplementos.com.br/l-carnitina-200gr-growth-supplements-p987573',
    marca: 'Growth'
  },
  {
    id: 'cafeina-emagrecimento',
    nome: 'Cafeína 200mg (60 cáps) - Growth',
    descricao: 'Termogênico ultra potente que eleva a taxa metabólica basal, estimula a quebra de células de gordura e fornece foco mental imbatível para potencializar o gasto calórico.',
    beneficios: [
      '200mg de cafeína anidra pura por dose líquida',
      'Acelera significativamente a queima térmica de calorias',
      'Melhora o estado de alerta, foco e vigor físico'
    ],
    imagem: '/input_file_1.png',
    objetivo: 'emagrecimento',
    categoria: 'Emagrecimento',
    link_afiliado: 'https://www.gsuplementos.com.br/cafeina-60-caps-200mg-growth-supplements-thermogenico-p987894',
    marca: 'Growth'
  },

  // HIPERTROFIA
  {
    id: 'whey-concentrado-hipertrofia',
    nome: 'Whey Protein Concentrado 80% (1kg) - Growth',
    descricao: 'Suplemento proteico padrão ouro para o ganho de massa muscular. Fornece proteínas concentradas de alto valor biológico com excelente perfil de aminoácidos essenciais e rica concentração de BCAA.',
    beneficios: [
      '80% de concentração de proteína pura por dose',
      'Perfil completo de BCAAs e aminoácidos para síntese proteica',
      'Ideal para a reconstrução muscular e reparo pós-treino'
    ],
    imagem: '/input_file_11.png',
    objetivo: 'hipertrofia',
    categoria: 'Proteínas',
    link_afiliado: 'https://www.gsuplementos.com.br/whey-protein-concentrado-1kg-growth-supplements-p985936',
    marca: 'Growth'
  },
  {
    id: 'creatina-hipertrofia',
    nome: 'Creatina Monohidratada (250g) - Growth',
    descricao: 'Suplemento essencial para o aumento dos estoques de fosfocreatina nos músculos. Promove hidratação celular, volumização muscular e aumento direto de massa magra de forma cientificamente comprovada.',
    beneficios: [
      '100% Creatina Monohidratada pura e testada',
      'Estimula a volumização celular e a retenção de água intramuscular',
      'Acelera consideravelmente a hipertrofia e a regeneração de tecidos'
    ],
    imagem: '/input_file_4.png',
    objetivo: 'hipertrofia',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/creatina-monohidratada-250gr-growth-supplements-p985931',
    marca: 'Growth'
  },
  {
    id: 'medium-whey-hipertrofia',
    nome: 'Medium Whey Protein (1kg) - Growth',
    descricao: 'Blend proteico estratégico com absorção média equilibrada para manter o balanço nitrogenado positivo no sangue, ideal para pós-treino ou lanches proteicos intermediários ao longo do dia.',
    beneficios: [
      'Proteína de média absorção com excelente custo-benefício',
      'Mantém o fluxo constante de aminoácidos para o músculo',
      'Sabor delicioso de chocolate, perfeito para shakes consistentes'
    ],
    imagem: '/input_file_13.png',
    objetivo: 'hipertrofia',
    categoria: 'Proteínas',
    link_afiliado: 'https://www.gsuplementos.com.br/medium-whey-protein-1kg-growth-supplements-p986001',
    marca: 'Growth'
  },

  // FORÇA
  {
    id: 'creapure-forca',
    nome: 'Creatina Creapure® (250g) - Growth',
    descricao: 'Creatina monohidratada premium com matéria-prima de patente alemã Creapure®, sinônimo de pureza máxima. Otimiza a produção de ATP muscular fornecendo força bruta e recuperação imediata em treinos de alta carga.',
    beneficios: [
      'Selo alemão Creapure® de altíssima pureza internacional',
      'Aumento explosivo de força muscular máxima e potência',
      'Melhora expressivamente a recuperação entre séries intensas'
    ],
    imagem: '/input_file_3.png',
    objetivo: 'forca',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/creatina-250g-creapure-growth-supplements-p985824',
    marca: 'Growth'
  },
  {
    id: 'beta-alanina-forca',
    nome: 'Beta-Alanina em Pó (250g) - Growth',
    descricao: 'Aumenta significativamente a carnosina muscular, que atua como um potente tamponante intracelular neutralizando a acidez (ácido lático), permitindo treinos de força mais prolongados e intensos.',
    beneficios: [
      'Aumenta consideravelmente o limite de repetições e séries com carga',
      'Bloqueia a queimação muscular induzida pelo ácido lático',
      'Excelente suporte para levantamento de peso e treinos intensos'
    ],
    imagem: '/input_file_0.png',
    objetivo: 'forca',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/beta-alanina-em-po-growth-supplements',
    marca: 'Growth'
  },
  {
    id: 'palatinose-forca',
    nome: 'Palatinose Isomaltulose (1kg) - Growth',
    descricao: 'Carboidrato inteligente de baixo índice glicêmico e absorção gradual. Fornece energia estável sem picos de insulina, ideal para preservar o glicogênio durante treinos de pura força e resistência.',
    beneficios: [
      'Fornecimento energético constante e duradouro para o corpo',
      'Evita hipoglicemia de rebote durante treinos pesados',
      'Auxilia no rendimento muscular sem comprometer a queima lipídica'
    ],
    imagem: '/input_file_8.png',
    objetivo: 'forca',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/palatinose-1kg-natural',
    marca: 'Growth'
  },

  // PERFORMANCE
  {
    id: 'taurina-performance',
    nome: 'Taurina 1000mg (120 comp) - Growth',
    descricao: 'Aminoácido com ação neuromuscular que otimiza a contratilidade muscular, reduz o estresse oxidativo e otimiza a performance cardiorrespiratória em atividades intensas.',
    beneficios: [
      '1000mg de taurina pura por porção de alta absorção',
      'Melhora a resistência aeróbica e o desempenho cardiovascular',
      'Otimiza o foco mental e a coordenação motora no esporte'
    ],
    imagem: '/input_file_10.png',
    objetivo: 'performance',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/taurina-1000mg-120-comprimidos-growth-supplements',
    marca: 'Growth'
  },
  {
    id: 'beta-alanina-performance',
    nome: 'Beta-Alanina Ultra (250g) - Growth',
    descricao: 'Aminoácido essencial para aumentar a tolerância aos treinos de alta intensidade and endurance, prevenindo a fadiga precoce e estendendo a performance anaeróbica e aeróbica do atleta.',
    beneficios: [
      'Aumenta consideravelmente a endurance física global',
      'Atrasa o limiar de fadiga muscular durante o esforço máximo',
      'Essencial para corredores, ciclistas e atletas de crossfit'
    ],
    imagem: '/input_file_0.png',
    objetivo: 'performance',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/beta-alanina-em-po-growth-supplements',
    marca: 'Growth'
  },
  {
    id: 'palatinose-performance',
    nome: 'Palatinose Pura (1kg) - Growth',
    descricao: 'Suplemento de isomaltulose que garante fornecimento sustentado de carboidratos complexos, mantendo os níveis de rendimento do atleta no pico máximo em esportes de longa duração.',
    beneficios: [
      'Liberação energética de fluxo contínuo sem oscilações glicêmicas',
      'Preserva as reservas corporais de glicogênio hepático e muscular',
      'Livre de desconfortos estomacais por sua digestão equilibrada'
    ],
    imagem: '/input_file_8.png',
    objetivo: 'performance',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/palatinose-1kg-natural',
    marca: 'Growth'
  },

  // SAÚDE
  {
    id: 'omega-3-saude',
    nome: 'Óleo de Peixe Ômega 3 (75 softgels) - Growth',
    descricao: 'Óleo de peixe premium rico em EPA e DHA purificado. Essencial para a saúde celular, cardiovascular, melhora da função cognitiva e combate a processos inflamatórios.',
    beneficios: [
      'Livre de metais pesados com alta concentração de EPA/DHA',
      'Excelente ação anti-inflamatória sistêmica natural',
      'Suporte comprovado para o cérebro, memória e articulações'
    ],
    imagem: '/input_file_7.png',
    objetivo: 'saude',
    categoria: 'Saúde & Longevidade',
    link_afiliado: 'https://www.gsuplementos.com.br/oleo-de-peixe-omega-3-75-softgel-growth-supplements-p985848',
    marca: 'Growth'
  },
  {
    id: 'multivitaminico-saude',
    nome: 'Multivitamínico Completo (120 caps) - Growth',
    descricao: 'Complexo com micronutrientes selecionados para preencher lacunas da dieta, fortalecendo a resposta imune corporal e regulando funções metabólicas primordiais do organismo.',
    beneficios: [
      '100% da IDR das principais vitaminas e minerais essenciais',
      'Potente efeito antioxidante que combate o estresse celular',
      'Otimiza a produção de energia diária e vitalidade corporal'
    ],
    imagem: '/input_file_6.png',
    objetivo: 'saude',
    categoria: 'Saúde & Longevidade',
    link_afiliado: 'https://www.gsuplementos.com.br/multivitaminico-120-caps-nova-formula-growth-supplements-p985851',
    marca: 'Growth'
  },
  {
    id: 'calcio-vitd-vitk-saude',
    nome: 'Cálcio + Vitamina D + Vitamina K (120 comp) - Growth',
    descricao: 'Sinergia óssea perfeita. A vitamina D3 otimiza a absorção do cálcio pelo organismo, enquanto a Vitamina K2 atua no direcionamento correto do mineral diretamente aos ossos e dentes.',
    beneficios: [
      'Fortalecimento da estrutura óssea e prevenção de desgaste',
      'Contém Vitamina K2 que evita calcificações vasculares perigosas',
      'Suporte para as funções musculares e saúde arterial global'
    ],
    imagem: '/input_file_2.png',
    objetivo: 'saude',
    categoria: 'Saúde & Longevidade',
    link_afiliado: 'https://www.gsuplementos.com.br/calcio-vitamina-d-vitamina-k-120-comp-growth-supplements',
    marca: 'Growth'
  },

  // PRÉ-TREINO
  {
    id: 'pre-treino-haze',
    nome: 'Pré-Treino Haze Hardcore (300g) - Growth',
    descricao: 'Fórmula explosiva hardcore desenvolvida com beta-alanina, cafeína, taurina e estimulantes para promover vasodilatação máxima, foco cognitivo insano e pump muscular extremo.',
    beneficios: [
      'Foco e concentração mental extremamente aguçados',
      'Promove vasodilatação, pump potente e transporte de oxigênio',
      'Retarda a fadiga de forma agressiva durante treinos brutais'
    ],
    imagem: '/input_file_9.png',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.gsuplementos.com.br/pre-treino-haze-hardcore-300gr-growth-supplements',
    marca: 'Growth'
  },
  {
    id: 'cafeina-pretreino',
    nome: 'Cafeína Pré-Treino 200mg (60 cáps) - Growth',
    descricao: 'Estímulo rápido e preciso de 200mg de cafeína anidra pura, ideal para consumo 30 minutos antes de treinos de alta exigência para aumentar a força explosiva e a resistência aeróbica.',
    beneficios: [
      'Reduz consideravelmente a percepção de esforço físico',
      'Acelera o tempo de reação e coordenação neuromuscular',
      'Máximo de energia de liberação rápida para quebrar recordes'
    ],
    imagem: '/input_file_1.png',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.gsuplementos.com.br/cafeina-60-caps-200mg-growth-supplements-thermogenico-p987894',
    marca: 'Growth'
  },
  {
    id: 'beta-alanina-pretreino',
    nome: 'Beta-Alanina Pré-Treino (250g) - Growth',
    descricao: 'Otimizador de performance de alta intensidade. Ajuda a suportar sessões de treino com maior volume de repetições por retardar a queimação muscular induzida pelo ácido lático.',
    beneficios: [
      'Aumenta o limiar de fadiga durante exercícios intermitentes',
      'Efeito tamponante intracelular prolongado',
      'Perfeito para atletas que treinam em alta intensidade ou bi-sets'
    ],
    imagem: '/input_file_0.png',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.gsuplementos.com.br/beta-alanina-em-po-growth-supplements',
    marca: 'Growth'
  }
];
