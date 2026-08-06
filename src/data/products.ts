import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // ==================== GROWTH SUPPLEMENTS ====================
  // EMAGRECIMENTO (Growth)
  {
    id: 'whey-protein-daily',
    nome: 'Whey Protein Daily (800g) - Sabor Chocolate - Growth',
    descricao: 'Proteína diária formulada com altíssimo teor de aminoácidos para apoiar o emagrecimento, promovendo saciedade prolongada e preservando a massa muscular magra em dietas de restrição calórica.',
    beneficios: [
      '22g de proteína de alto valor biológico por porção',
      'Auxilia no controle do apetite e manutenção de massa magra',
      'Rico em nutrientes essenciais com excelente digestibilidade'
    ],
    imagem: 'src/public/Produtos/Growth/Whey-protein-daily-growth.webp',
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
    imagem: 'src/public/Produtos/Growth/L-Carnitina-growth.webp',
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
    imagem: 'src/public/Produtos/Growth/Cafeina-growth.webp',
    objetivo: 'emagrecimento',
    categoria: 'Emagrecimento',
    link_afiliado: 'https://www.gsuplementos.com.br/cafeina-60-caps-200mg-growth-supplements-thermogenico-p987894',
    marca: 'Growth'
  },

  // HIPERTROFIA (Growth)
  {
    id: 'whey-concentrado-hipertrofia',
    nome: 'Whey Protein Concentrado 80% (1kg) - Sabor Natural - Growth',
    descricao: 'Suplemento proteico padrão ouro para o ganho de massa muscular. Fornece proteínas concentradas de alto valor biológico com excelente perfil de aminoácidos essenciais e rica concentração de BCAA.',
    beneficios: [
      '80% de concentração de proteína pura por dose',
      'Perfil completo de BCAAs e aminoácidos para síntese proteica',
      'Ideal para a reconstrução muscular e reparo pós-treino'
    ],
    imagem: 'src/public/Produtos/Growth/Whey-concentrado-growth.webp',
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
    imagem: 'src/public/Produtos/Growth/Creatina-monohidratada-growth.webp',
    objetivo: 'hipertrofia',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/creatina-monohidratada-250gr-growth-supplements-p985931',
    marca: 'Growth'
  },
  {
    id: 'medium-whey-hipertrofia',
    nome: 'Medium Whey Protein (1kg) - Sabor Chocolate - Growth',
    descricao: 'Blend proteico estratégico com absorção média equilibrada para manter o balanço nitrogenado positivo no sangue, ideal para pós-treino ou lanches proteicos intermediários ao longo do dia.',
    beneficios: [
      'Proteína de média absorção com excelente custo-benefício',
      'Mantém o fluxo constante de aminoácidos para o muscle',
      'Sabor delicioso de chocolate, perfeito para shakes consistentes'
    ],
    imagem: 'src/public/Produtos/Growth/Whey-protein-medium-growth.webp',
    objetivo: 'hipertrofia',
    categoria: 'Proteínas',
    link_afiliado: 'https://www.gsuplementos.com.br/medium-whey-protein-1kg-growth-supplements-p986001',
    marca: 'Growth'
  },

  // FORÇA (Growth)
  {
    id: 'creapure-forca',
    nome: 'Creatina Creapure® (250g) - Growth',
    descricao: 'Creatina monohidratada premium com matéria-prima de patente alemã Creapure®, sinônimo de pureza máxima. Otimiza a produção de ATP muscular fornecendo força bruta e recuperação imediata em treinos de alta carga.',
    beneficios: [
      'Selo alemão Creapure® de altíssima pureza internacional',
      'Aumento explosivo de força muscular máxima e potência',
      'Melhora expressivamente a recuperação entre séries intensas'
    ],
    imagem: 'src/public/Produtos/Growth/Creapuro-growth.webp',
    objetivo: 'forca',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/creatina-250g-creapure-growth-supplements-p985824',
    marca: 'Growth'
  },
  {
    id: 'beta-alanina-forca',
    nome: 'Beta-Alanine (250g) - Growth',
    descricao: 'Aumenta significativamente a carnosina muscular, que atua como um potente tamponante intracelular neutralizando a acidez (ácido lático), permitindo treinos de força mais prolongados e intensos.',
    beneficios: [
      'Aumenta consideravelmente o limite de repetições e séries com carga',
      'Bloqueia a queimação muscular induzida pelo ácido lático',
      'Excelente suporte para levantamento de peso e treinos intensos'
    ],
    imagem: 'src/public/Produtos/Growth/Beta-alanina-growth.webp',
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
    imagem: 'src/public/Produtos/Growth/Palatinose-1-kilo.webp',
    objetivo: 'forca',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/palatinose-1kg-natural',
    marca: 'Growth'
  },

  // PERFORMANCE (Growth)
  {
    id: 'taurina-performance',
    nome: 'Taurina 1000mg (120 comp) - Growth',
    descricao: 'Aminoácido com ação neuromuscular que otimiza a contratilidade muscular, reduz o estresse oxidativo e otimiza a performance cardiorrespiratória em atividades intensas.',
    beneficios: [
      '1000mg de taurina pura por porção de alta absorção',
      'Melhora a resistência aeróbica e o desempenho cardiovascular',
      'Otimiza o foco mental e a coordenação motora no esporte'
    ],
    imagem: 'src/public/Produtos/Growth/Taurina-growth.webp',
    objetivo: 'performance',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/taurina-1000mg-120-comprimidos-growth-supplements',
    marca: 'Growth'
  },
  {
    id: 'beta-alanina-performance',
    nome: 'Beta-Alanine (250g) - Growth',
    descricao: 'Aminoácido essencial para aumentar a tolerância aos treinos de alta intensidade e endurance, prevenindo a fadiga precoce e estendendo a performance anaeróbica e aeróbica do atleta.',
    beneficios: [
      'Aumenta consideravelmente a endurance física global',
      'Atrasa o limiar de fadiga muscular durante o esforço máximo',
      'Essencial para corredores, ciclistas e atletas de crossfit'
    ],
    imagem: 'src/public/Produtos/Growth/Beta-alanina-growth.webp',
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
    imagem: 'src/public/Produtos/Growth/Palatinose-1-kilo.webp',
    objetivo: 'performance',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.gsuplementos.com.br/palatinose-1kg-natural',
    marca: 'Growth'
  },

  // SAÚDE (Growth)
  {
    id: 'omega-3-saude',
    nome: 'Óleo de Peixe Ômega 3 (75 softgels) - Growth',
    descricao: 'Óleo de peixe premium rico em EPA e DHA purificado. Essencial para a saúde celular, cardiovascular, melhora da função cognitiva e combate a processos inflamatórios.',
    beneficios: [
      'Livre de metais pesados com alta concentração de EPA/DHA',
      'Excelente ação anti-inflamatória sistêmica natural',
      'Suporte comprovado para o cérebro, memória e articulações'
    ],
    imagem: 'src/public/Produtos/Growth/Omega-3.webp',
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
    imagem: 'src/public/Produtos/Growth/Multivitaminico.webp',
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
    imagem: 'src/public/Produtos/Growth/Calcio-vit-d-vit-k.webp',
    objetivo: 'saude',
    categoria: 'Saúde & Longevidade',
    link_afiliado: 'https://www.gsuplementos.com.br/calcio-vitamina-d-vitamina-k-120-comp-growth-supplements',
    marca: 'Growth'
  },

  // PRÉ-TREINO (Growth)
  {
    id: 'pre-treino-haze',
    nome: 'Pré-Treino Haze Hardcore (300g) - Sabor Limão - Growth',
    descricao: 'Fórmula explosiva hardcore desenvolvida com beta-alanina, cafeína, taurina e estimulantes para promover vasodilatação máxima, foco cognitivo insano e pump muscular extremo.',
    beneficios: [
      'Foco e concentração mental extremamente aguçados',
      'Promove vasodilatação, pump potente e transporte de oxigênio',
      'Retarda a fadiga de forma agressiva durante treinos brutais'
    ],
    imagem: 'src/public/Produtos/Growth/Pretreino-haze-growth.webp',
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
    imagem: 'src/public/Produtos/Growth/Cafeina-growth.webp',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.gsuplementos.com.br/cafeina-60-caps-200mg-growth-supplements-thermogenico-p987894',
    marca: 'Growth'
  },
  {
    id: 'beta-alanina-pretreino',
    nome: 'Beta-Alanine (250g) - Growth',
    descricao: 'Otimizador de performance de alta intensidade. Ajuda a suportar sessões de treino com maior volume de repetições por retardar a queimação muscular induzida pelo ácido lático.',
    beneficios: [
      'Aumenta o limiar de fadiga durante exercícios intermitentes',
      'Efeito tamponante intracelular prolongado',
      'Perfeito para atletas que treinam em alta intensidade ou bi-sets'
    ],
    imagem: 'src/public/Produtos/Growth/Beta-alanina-growth.webp',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.gsuplementos.com.br/beta-alanina-em-po-growth-supplements',
    marca: 'Growth'
  },

  // ==================== MAX TITANIUM ====================
  // EMAGRECIMENTO (Max Titanium)
  {
    id: 'twohot-emagrecimento',
    nome: '2Hot Termogênico (200g) - Sabor Guaraná com Açaí - Max Titanium',
    descricao: 'Termogênico de alta tecnologia com ingredientes selecionados para acelerar a queima de gordura e aumentar o foco mental e a energia diária em treinos intensos.',
    beneficios: [
      'Estimula o gasto calórico e a queima lipídica profunda',
      'Fornece energia intensa e duradoura para o treino',
      'Ajuda a regular a retenção de líquidos com efeito diurético'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/2Hot-Max-Titanium.png',
    objetivo: 'emagrecimento',
    categoria: 'Emagrecimento',
    link_afiliado: 'https://www.maxtitanium.com.br/2hot-200g/p?skuid=2720',
    marca: 'Max Titanium'
  },
  {
    id: 'lcarnitina-caps-emagrecimento',
    nome: 'L-Carnitina (60 Caps) - Max Titanium',
    descricao: 'L-Carnitina 2000 pura em cápsulas projetada para otimizar o transporte e quebra de ácidos graxos dentro das mitocôndrias, aumentando o uso da gordura como energia celular.',
    beneficios: [
      'Acelera a queima de gordura e definição muscular',
      'Potencializa a resistência muscular nos treinos aeróbicos',
      'Cápsulas ultra-absorvíveis e práticas para o dia a dia'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/L-carnitine-Max-titanium.png',
    objetivo: 'emagrecimento',
    categoria: 'Emagrecimento',
    link_afiliado: 'https://www.maxtitanium.com.br/l-carnitine-2000-pote-com-60-capsulas/p?srsltid=AfmBOooNMq0lgu3G884k9baqlJm6TceQh0joArbd5fxmbjGA_5g3VlIZ',
    marca: 'Max Titanium'
  },
  {
    id: 'fire-black-emagrecimento',
    nome: 'Fire Black (60 Caps) - Max Titanium',
    descricao: 'Termogênico potente com alta dose de cafeína pura projetado para acelerar o metabolismo basal, aumentar a queima de gorduras e otimizar a resistência esportiva.',
    beneficios: [
      'Acelera o metabolismo basal auxiliando na queima de calorias',
      'Melhora a concentração, foco e rendimento cognitivo nos treinos',
      'Oferece um pique duradouro para treinos intensos e cardio de alta queima'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Fire-Black-Max-Titanium.png',
    objetivo: 'emagrecimento',
    categoria: 'Emagrecimento',
    link_afiliado: 'https://www.maxtitanium.com.br/fire-black-60-caps/p?skuid=16',
    marca: 'Max Titanium'
  },

  // HIPERTROFIA (Max Titanium)
  {
    id: 'top-whey-3w-hipertrofia',
    nome: 'TOP Whey 3W (900g) - Sabor Baunilha - Max Titanium',
    descricao: 'Proteína campeã de preferência nacional contendo Whey Protein Concentrado, Isolado e Hidrolisado. Ideal para reconstrução muscular veloz pós-treino com perfil completo de BCAAs.',
    beneficios: [
      'Combinação perfeita de proteínas de rápida e média absorção',
      'Rico em aminoácidos de cadeia ramificada para anabolismo ótimo',
      'Alta concentração de pureza e sabor incrivelmente delicioso'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Top-Whey-3W-Max-Titanium.png',
    objetivo: 'hipertrofia',
    categoria: 'Proteínas',
    link_afiliado: 'https://www.maxtitanium.com.br/top-whey-3w-mais-performance-900g/p?skuid=106',
    marca: 'Max Titanium'
  },
  {
    id: 'creatina-max-hipertrofia',
    nome: 'Creatina (300g) - Max Titanium',
    descricao: 'Creatina Monohidratada de altíssima qualidade formulada para preencher os estoques musculares de energia explosiva e promover ganho de força e volume corporal acelerados.',
    beneficios: [
      'Aumento direto de carga e explosão física nos exercícios básicos',
      'Estimula a volumização sarcoplasmática para músculos cheios',
      'Acelera a regeneração de tecidos entre os dias de treino pesado'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Creatine-300g-Max-Titanium.png',
    objetivo: 'hipertrofia',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.maxtitanium.com.br/creatina-pote-300g/p?skuid=31',
    marca: 'Max Titanium'
  },
  {
    id: 'mass-titanium-hipertrofia',
    nome: 'Mass Titanium 17500 - Refil (1,4kg) - Sabor Chocolate - Max Titanium',
    descricao: 'Hipercalórico de alto valor nutricional contendo carboidratos simples e complexos para reposição energética, aliados a proteínas de alta qualidade para o ganho robusto de massa magra.',
    beneficios: [
      'Garante o superávit calórico necessário para biotipos magros',
      'Excelente blend com proteínas do soro do leite (Whey) e albumina',
      'Evita o catabolismo garantindo energia contínua para os tecidos'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Mass-Titanium-Max-Titanium.png',
    objetivo: 'hipertrofia',
    categoria: 'Hipercalóricos',
    link_afiliado: 'https://www.maxtitanium.com.br/mass-titanium-17500-14kg/p?skuid=97',
    marca: 'Max Titanium'
  },

  // FORÇA (Max Titanium)
  {
    id: 'creatina-creapure-dino-forca',
    nome: 'Creatina Creapure® Linha Dino (250g) - Max Titanium',
    descricao: 'A creatina com o selo premium Creapure® em parceria especial. Garante uma pureza internacional incomparável de 100%, ideal para elevar a força explosiva ao limite absoluto.',
    beneficios: [
      'Selo alemão de pureza certificada Creapure® de altíssimo nível',
      'Incomparável ganho de força máxima e potência anaeróbica',
      'Acelera a ressíntese de ATP e recuperação entre as séries'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Creatina-Creapure-Dino-Max-Titanium.png',
    objetivo: 'forca',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.maxtitanium.com.br/creatina-creapure-dino/p?skuid=1179',
    marca: 'Max Titanium'
  },
  {
    id: 'beta-alanina-max-forca',
    nome: 'Beta-Alanina (150g) - Max Titanium',
    descricao: 'Aminoácido com efeito tamponante muscular de carnosina. Combate o excesso de íons de hidrogênio gerados pelo ácido lático, permitindo mais repetições de força pesada.',
    beneficios: [
      'Retarda a fadiga muscular e queimação celular no treino pesado',
      'Auxilia no aumento do volume total de treinamento e cargas',
      '100% pura para maior rendimento e força extrema sustentada'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Beta-Alanina-Max-Titanium.png',
    objetivo: 'forca',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.maxtitanium.com.br/beta-alanina-150g/p?skuid=342',
    marca: 'Max Titanium'
  },
  {
    id: 'bcaa-max-forca',
    nome: 'BCAA 2400 (60 Caps) - Max Titanium',
    descricao: 'Aminoácidos essenciais de cadeia ramificada de alta concentração para dar suporte energético às fibras musculares, diminuir o estresse físico e estimular a síntese proteica.',
    beneficios: [
      'Diminui consideravelmente as dores musculares pós-treino (DOMS)',
      'Acelera a síntese anabólica de proteínas nos treinos de força',
      'Evita que o organismo use massa muscular magra como combustível'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/BCAA 2400 60 capsulas-Photoroom.png',
    objetivo: 'forca',
    categoria: 'Recuperação',
    link_afiliado: 'https://www.maxtitanium.com.br/bcaa-2400-pote-com-60-capsulas/p?skuid=20',
    marca: 'Max Titanium'
  },

  // PERFORMANCE (Max Titanium)
  {
    id: 'horus-gel-performance',
    nome: 'Horus Gel (10 un Sachê) - Sabor Frutas Vermelhas - Max Titanium',
    descricao: 'Prático gel energético intra ou pré-treino formulado com aminoácidos, cafeína e carboidratos de rápida assimilação para elevar a performance do atleta de forma instantânea.',
    beneficios: [
      'Formato prático em sachê de uso imediato sem necessidade de misturas',
      'Foco cognitivo e potência muscular elevados de forma imediata',
      'Ideal para treinos intensos, corridas, crossfit e esportes de resistência'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Horus-Gel-Max-Titanium.png',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.maxtitanium.com.br/horus-gel-/p?skuid=1087',
    marca: 'Max Titanium'
  },
  {
    id: 'beta-alanina-max-performance',
    nome: 'Beta-Alanina Performance (150g) - Max Titanium',
    descricao: 'Fórmula em pó desenvolvida para atletas que buscam prolongar o rendimento esportivo, diminuindo o estresse muscular e a fadiga em modalidades intermitentes de alta exigência.',
    beneficios: [
      'Aumento notável de endurance e limiar aeróbico',
      'Auxilia no tamponamento celular estendendo o tempo de esforço',
      'Fórmula pura em pó com dosagem ajustável para atletas'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Beta-Alanina-Max-Titanium.png',
    objetivo: 'performance',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.maxtitanium.com.br/beta-alanina-150g/p?skuid=342',
    marca: 'Max Titanium'
  },
  {
    id: 'max-energy-performance',
    nome: 'Max Energy 269ML (Fardo 6 Latas) - Sabor Framboesa - Max Titanium',
    descricao: 'Energético premium sabor framboesa gaseificado com cafeína, taurina e vitaminas do complexo B. Desenvolvido especificamente para apoiar o rendimento do atleta.',
    beneficios: [
      'Garante foco máximo, vigor corporal e agilidade de reação instantânea',
      'Ação tônica neuromuscular com doses otimizadas de Taurina',
      'Sabor de framboesa delicioso e ultra refrescante antes ou durante o treino'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Max-Energy-Max-Titanium.png',
    objetivo: 'performance',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.maxtitanium.com.br/max-energy-framboesa-269ml-novo/p?skuid=827',
    marca: 'Max Titanium'
  },

  // SAÚDE (Max Titanium)
  {
    id: 'omega-3-max-saude',
    nome: 'Ômega 3 (90 Caps) - Max Titanium',
    descricao: 'Suplemento de óleo de peixe de alta pureza e concentração contendo ácidos graxos poli-insaturados EPA e DHA essenciais para as membranas celulares e saúde cardiovascular.',
    beneficios: [
      'Poderosa ação anti-inflamatória natural para articulações e tecidos',
      'Fortalecimento da saúde cognitiva, memória e conexões neurais',
      'Zero metais pesados garantindo segurança de consumo contínuo'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/OMEGA-3-90-CAPS-Photoroom.png',
    objetivo: 'saude',
    categoria: 'Saúde & Longevidade',
    link_afiliado: 'https://www.maxtitanium.com.br/omega-3-90-capsulas/p?skuid=33',
    marca: 'Max Titanium'
  },
  {
    id: 'multimax-saude',
    nome: 'Multimax Complex (90 Caps) - Max Titanium',
    descricao: 'Complexo multivitamínico de alta absorção formulado especificamente para esportistas, ajudando a regular reações metabólicas vitais e acelerar a recuperação sistêmica.',
    beneficios: [
      'Imprescindível para manter a imunidade resistente em treinos exaustivos',
      'Auxilia na digestão e na absorção de macronutrientes da dieta',
      'Combate radicais livres com potente efeito protetor celular'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Multimax-Complex-Max-Titanium.png',
    objetivo: 'saude',
    categoria: 'Saúde & Longevidade',
    link_afiliado: 'https://www.maxtitanium.com.br/multimax-complex-pote-com-90-capsulas/p?skuid=87',
    marca: 'Max Titanium'
  },
  {
    id: 'zma-max-saude',
    nome: 'ZMA (90 Caps) - Max Titanium',
    descricao: 'Fórmula patenteada de Zinco, Magnésio Aspartato e Vitamina B6 que atua no sistema neuromuscular estimulando o sono anabólico e a regulação de hormônios endógenos.',
    beneficios: [
      'Garante excelente qualidade do sono profundo (fase REM)',
      'Suporta a regeneração muscular e síntese celular noturna',
      'Ajuda a evitar cãibras de repetição e espasmos de fadiga'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/ZMA-Max-Titanium.png',
    objetivo: 'saude',
    categoria: 'Saúde & Longevidade',
    link_afiliado: 'https://www.maxtitanium.com.br/zma-90-caps-max-titanium/p?skuid=27',
    marca: 'Max Titanium'
  },

  // PRÉ-TREINO (Max Titanium)
  {
    id: 'egide-pretreino',
    nome: 'Pre Workout - Égide Linha Dino (300g) - Sabor Pineapple & Mango - Max Titanium',
    descricao: 'Pré-treino completo com fórmula que combina Beta-Alanina, Taurina, Cafeína, Tirosina e Arginina em proporções otimizadas para focar a mente e dar vasodilação extrema.',
    beneficios: [
      'Incrível pump muscular decorrente de excelente vasodilatação',
      'Melhora a tolerância e o rendimento físico em treinos exaustivos',
      'Sabor incomparável e refrescante com rápida ação energética'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Egide-Abacaxi-com-Manga-Max-Titanium.png',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.maxtitanium.com.br/egide-300g/p?skuid=793',
    marca: 'Max Titanium'
  },
  {
    id: 'night-train-pretreino',
    nome: 'Pre Workout - Night Train - Sabor Frutas Vermelhas - Max Titanium',
    descricao: 'Fórmula inovadora de pré-treino desenvolvida especificamente para treinos noturnos. Livre de cafeína para garantir energia limpa e vasodilatação sem alterar o ciclo de sono.',
    beneficios: [
      'Pump muscular absurdo e vasodilatação sem estímulo adrenérgico',
      'Auxilia no foco cognitivo sem tirar o sono pós-treino',
      'Perfeito para quem treina à noite após o expediente'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/Night-Train-Max-Titanium.png',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.maxtitanium.com.br/night-train-/p?skuid=1074',
    marca: 'Max Titanium'
  },
  {
    id: 'twohot-pretreino',
    nome: '2Hot Termogênico (200g) - Sabor Guaraná com Açaí - Max Titanium',
    descricao: 'Suplemento multifuncional que pode ser consumido como pré-treino de queima calórica. Suas substâncias estimulam a circulação e otimizam a sudorese e queima de gorduras.',
    beneficios: [
      'Eleva exponencialmente a temperatura interna otimizando o cardio',
      'Fornece energia rápida a partir da oxidação de gorduras',
      'Fórmula solúvel de rápida absorção e delicioso sabor'
    ],
    imagem: 'src/public/Produtos/MaxTitatinum/2Hot-Max-Titanium.png',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.maxtitanium.com.br/2hot-200g/p?skuid=2720',
    marca: 'Max Titanium'
  },

  // ==================== INTEGRALMEDICA ====================
  // EMAGRECIMENTO (Integralmedica)
  {
    id: 'therma-pro-emagrecimento',
    nome: 'Therma Pro Hardcore (60 Caps) - Integralmedica',
    descricao: 'Termogênico lendário e pioneiro de queima metabólica concentrada. Formulado com cafeína anidra de ação rápida para promover saciedade e otimizar a oxidação lipídica.',
    beneficios: [
      'Foco e estímulo metabólico extremo para treinos cardiovasculares',
      'Auxilia no controle e repressão de apetite por doces e carboidratos',
      'Altíssima taxa de queima térmica por lipólise profunda'
    ],
    imagem: 'src/public/Produtos/Integralmedica/therma-pro-hardcore-Integralmedica.png',
    objetivo: 'emagrecimento',
    categoria: 'Emagrecimento',
    link_afiliado: 'https://www.integralmedica.com.br/therma-pro/p?tamanho=60+C%C3%A1psulas&sabor=Neutro',
    marca: 'Integralmedica'
  },
  {
    id: 'lcarn-caps-emagrecimento',
    nome: 'L-Carn 2000 (120 Caps) - Integralmedica',
    descricao: 'Suplemento de L-Carnitina líquida premium em cápsulas gelatinosas que estimula o organismo a usar gorduras localizadas como substrato principal de energia nos aeróbicos.',
    beneficios: [
      'Acelera o emagrecimento saudável preservando as proteínas do músculo',
      'Promove a oxidação lipídica e acelera a definição física geral',
      'Excelente absorção entérica para treinos intensos de endurance'
    ],
    imagem: 'src/public/Produtos/Integralmedica/L-carnitina-integralmedica.png',
    objetivo: 'emagrecimento',
    categoria: 'Emagrecimento',
    link_afiliado: 'https://www.mercadolivre.com.br/l-carn-120-caps-integralmedica/p/MLB28300267#polycard_client=search-desktop&be_origin=backend&overlay_label=not_apply&search_layout=grid&position=1&type=product&tracking_id=04416932-dcd1-4900-9007-0cafa5164753&wid=MLB7208468890&sid=search',
    marca: 'Integralmedica'
  },

  // HIPERTROFIA (Integralmedica)
  {
    id: 'whey-concentrado-integral-hipertrofia',
    nome: 'Whey Protein Concentrado (900g) - Sabor Chocolate - Integralmedica',
    descricao: 'Whey de alta fidelidade e concentração proteica, desenvolvido para atletas que necessitam de suporte pós-treino premium de macro-aminoácidos para hipertrofia acelerada.',
    beneficios: [
      '100% proteína extraída do soro de leite concentrado e filtrado',
      'Fornece excelente balanço de nitrogênio para tecidos em recuperação',
      'Incrível sabor e textura encorpada ideal para shakes consistentes'
    ],
    imagem: 'src/public/Produtos/Integralmedica/whey-protein-concentrado-chocolate-Integralmedica.png',
    objetivo: 'hipertrofia',
    categoria: 'Proteínas',
    link_afiliado: 'https://www.integralmedica.com.br/whey-protein-concentrado-900g/p?tamanho=900g&sabor=Chocolate',
    marca: 'Integralmedica'
  },
  {
    id: 'creatina-hardcore-integral-hipertrofia',
    nome: 'Creatina Hardcore (300g) - Integralmedica',
    descricao: 'Suplemento monohidratado puro da linha Hardcore. Otimiza os estoques corporais de fosfocreatina para ganho rápido de massa livre de gorduras and hidratação celular.',
    beneficios: [
      'Creatina 100% pura sem adição de sódio ou carboidratos',
      'Aumenta o volume muscular dando aspecto denso e cheio',
      'Apoio essencial para exercícios de alta intensidade'
    ],
    imagem: 'src/public/Produtos/Integralmedica/creatina-hardcore-integralmedica.png',
    objetivo: 'hipertrofia',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.integralmedica.com.br/creatina-100-pura-300g-integralmedica/p?tamanho=300g&sabor=Neutro',
    marca: 'Integralmedica'
  },
  {
    id: 'whey-isolado-integral-hipertrofia',
    nome: 'Iso Triple Zero - Whey Isolado (900g) - Sabor Chocolate - Integralmedica',
    descricao: 'Fórmula ultra-pura de proteína isolada (WPI) com zero carboidratos, zero gorduras e zero lactose. Perfeito para absorção imediata sem alterar balanço calórico.',
    beneficios: [
      'Absorção ultra veloz de macronutrientes pós-treino',
      'Garante 100% de pureza e zero retenção de digestão',
      'Excelente fonte proteica de alto valor biológico'
    ],
    imagem: 'src/public/Produtos/Integralmedica/whey-protein-isolado-900g-Integralmedica.png',
    objetivo: 'hipertrofia',
    categoria: 'Proteínas',
    link_afiliado: 'https://www.integralmedica.com.br/whey-protein-isolado-900g/p?tamanho=900g&sabor=Chocolate',
    marca: 'Integralmedica'
  },

  // FORÇA (Integralmedica)
  {
    id: 'creapure-integral-forca',
    nome: 'Creatina Creapure® (300g) - Integralmedica',
    descricao: 'Creatina de altíssimo padrão com selo original Creapure® de pureza internacional. Atua na hidratação intracelular e aumento de energia nas contrações de força extrema.',
    beneficios: [
      'Selo alemão oficial de máxima pureza comprovada em laboratório',
      'Rápido aumento de carga em supino, agachamento e levantamento',
      'Apoia os processos de síntese de tecidos após treinos exaustivos'
    ],
    imagem: 'src/public/Produtos/Integralmedica/creatina-creapure-Integralmedica.png',
    objetivo: 'forca',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.integralmedica.com.br/creatina-creapure-300g/p?sabor=Neutro',
    marca: 'Integralmedica'
  },
  {
    id: 'bcaa-integral-forca',
    nome: 'BCAA 2044mg (90 Caps) - Integralmedica',
    descricao: 'BCAA de alta performance contendo L-Leucina, L-Isoleucina e L-Valina em proporções concentradas para mitigar o desgaste das fibras musculares e otimizar o ganho de força.',
    beneficios: [
      'Elevada concentração de 2044mg de aminoácidos puros por dose',
      'Combate o catabolismo estimulando a recuperação neuromuscular',
      'Fácil deglutição em cápsulas seguras de rápida liberação'
    ],
    imagem: 'src/public/Produtos/Integralmedica/bcaa-integralmedica.png',
    objetivo: 'forca',
    categoria: 'Recuperação',
    link_afiliado: 'https://www.integralmedica.com.br/bcaa-2044-2/p?_pos=1&_psid=91c927f15&_psq=bc&_ss=e&tamanho=90+C%C3%A1psulas&sabor=Sem+sabor',
    marca: 'Integralmedica'
  },

  // PERFORMANCE (Integralmedica)
  {
    id: 'energy-gel-vo2-c30-cafeina',
    nome: 'Energy Gel VO2 C30 C/ Cafeína (10 un) - Sabor Salted Caramel  - Integralmedica',
    descricao: 'Sachê de carboidratos complexos sabor Salted Caramel acrescido de cafeína ativa para explosão e foco mental duradouros em esportes de resistência.',
    beneficios: [
      'Combina Maltodextrina e Palatinose para energia rápida e prolongada',
      'Dose ativa de cafeína para focar e reduzir a percepção de cansaço',
      'Excelente sabor de caramelo salgado que previne fadiga sensorial'
    ],
    imagem: 'src/public/Produtos/Integralmedica/energy-gel-vo2-c30-com-cafeina-salted-caramel-Integralmedica.png',
    objetivo: 'performance',
    categoria: 'Suplementos de Energia',
    link_afiliado: 'https://www.integralmedica.com.br/energy-gel-vo2-c30-com-cafeina/p?_pos=2&_sid=17407523a&_ss=r&tamanho=10+unidades&sabor=Salted+Caramel',
    marca: 'Integralmedica'
  },
  {
    id: 'beta-alanina-integral-performance',
    nome: 'Beta-Alanine Pura (123g) - Integralmedica',
    descricao: 'Neutralizador de ácido lático de altíssima eficiência. Ajuda ciclistas, corredores e crossfiteiros a manter o pico de desempenho atlético por muito mais tempo.',
    beneficios: [
      'Minimiza a dor muscular ácida estendendo o fôlego',
      'Fundamental para atividades físicas de alta intensidade e endurance',
      'Auxilia na performance cardiovascular e anaeróbica global'
    ],
    imagem: 'src/public/Produtos/Integralmedica/Beta-alanina-Integralmedica.png',
    objetivo: 'performance',
    categoria: 'Força & Energia',
    link_afiliado: 'https://www.integralmedica.com.br/beta-alanina-em-po-123g/p?_pos=1&_psid=10d1a9d06&_psq=beta&_ss=e&tamanho=123g&sabor=Neutro',
    marca: 'Integralmedica'
  },
  {
    id: 'energy-gel-vo2-c30-semcafeina',
    nome: 'Energy Gel VO2 C30 S/ Cafeína (10 un) - Sabor Banana - Integralmedica',
    descricao: 'Gel energético de rápida assimilação sabor banana. Desenvolvido para reposição eletrolítica e energética constante, livre de estimulantes.',
    beneficios: [
      'Absorção equilibrada de frutose e glicose sem picos perigosos',
      'Ideal para consumir continuamente ao longo de provas ou maratonas',
      'Repõe eletrólitos cruciais evitando desidratação e cãibras'
    ],
    imagem: 'src/public/Produtos/Integralmedica/energy-gel-vo2-c30-10-unidades-banana-Integralmedica.png',
    objetivo: 'performance',
    categoria: 'Suplementos de Energia',
    link_afiliado: 'https://www.integralmedica.com.br/energy-gel-v02-c30-sem-cafeina/p?_pos=1&_sid=17407523a&_ss=r&tamanho=10+unidades&sabor=Banana',
    marca: 'Integralmedica'
  },

  // SAÚDE (Integralmedica)
  {
    id: 'omega-3-integral-saude',
    nome: 'Ômega 3 (120 Caps) - Integralmedica',
    descricao: 'Óleo de peixe concentrado com alta dose de EPA e DHA. Combate os radicais livres e inflamações nas articulações promovendo longevidade.',
    beneficios: [
      'Poderoso efeito antioxidante e anti-inflamatório nas articulações',
      'Auxilia na regulação lipídica e proteção arterial cardiovascular',
      'Fórmula purificada livre de refluxos ou sabores de peixe indesejados'
    ],
    imagem: 'src/public/Produtos/Integralmedica/omega-3-Integralmedica.png',
    objetivo: 'saude',
    categoria: 'Saúde & Longevidade',
    link_afiliado: 'https://www.netshoes.com.br/p/omega-3-120-capsulas-integralmedica-incolor-K3K-0824-460?campaign=gglepqpla&selected=K3K-0824-460-01&sellerId=13891&gclsrc=aw.ds&utm_term=source~google~~campaign~22810267854~~adset~182414227189_~~content~765129310231~~term~&gad_source=1&gad_campaignid=22810267854&gbraid=0AAAAADje7YYT8BS5DrQFyYd8wdEIcHoji&gclid=Cj0KCQjwg5zTBhCLARIsAP2AFU76RfMai6S_IBFgeZCkNLQFFLFhDW-gtgnSLmiXt0xKddVZs08VWtcaAmsvEALw_wcB',
    marca: 'Integralmedica'
  },
  {
    id: 'zma-booster-integral-saude',
    nome: 'ZMA Testo Booster (60 Caps) - Integralmedica',
    descricao: 'Combinação otimizada de Zinco, Magnésio e vitamina B6 para apoiar a síntese de testosterona livre de forma segura e regular a qualidade do sono profundo.',
    beneficios: [
      'Apoia os níveis hormonais anabólicos em homens e mulheres ativos',
      'Estimula uma noite de sono relaxante com regeneração muscular',
      'Auxilia na reposição mineral perdida no suor excessivo do treino'
    ],
    imagem: 'src/public/Produtos/Integralmedica/zma-testo-booster-integralmedica.png',
    objetivo: 'saude',
    categoria: 'Saúde & Longevidade',
    link_afiliado: 'https://www.integralmedica.com.br/zma-60-capsulas/p?tamanho=60+c%C3%A1psulas&sabor=Sem+sabor',
    marca: 'Integralmedica'
  },

  // PRÉ-TREINO (Integralmedica)
  {
    id: 'prime-md-pretreino',
    nome: 'Pré-Treino Prime MD (300g) - Vermelho Sangue (Frutas Vermelhas) - Integralmedica',
    descricao: 'Fórmula ultra-hardcore desenvolvida com Beta-Alanina, Cafeína, Taurina e precursores de Óxido Nítrico para gerar foco explosivo e pump absurdo sabor Frutas Vermelhas.',
    beneficios: [
      'Excelente pump e dilatação das artérias no músculo-alvo',
      'Aumenta bruscamente a disposição e foco na rotina de treinos',
      'Retarda a fadiga muscular periférica nas repetições finais'
    ],
    imagem: 'src/public/Produtos/Integralmedica/pre-treino-prime-md-Integramedica.png',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.integralmedica.com.br/pre-treino-prime-md/p?sabor=VERMELHO+SANGUE++%28Frutas+vermelhas%29',
    marca: 'Integralmedica'
  },
  {
    id: 'huger-pretreino',
    nome: 'Huger Pré-Treino (320g) - Sabor Apple Dream - Integralmedica',
    descricao: 'Pré-treino premium ultra concentrado formulado com arginina, beta-alanina, cafeína pura e tirosina para aumentar o limiar de dor e estender o vigor atlético no treino.',
    beneficios: [
      'Estágio máximo de foco, atenção e conexão mente-músculo',
      'Fórmula avançada de vasodilatação para vascularização aparente',
      'Delicioso sabor premium Apple Dream para consumo refrescante'
    ],
    imagem: 'src/public/Produtos/Integralmedica/huger-pre-treino-integralmedica.png',
    objetivo: 'performance',
    categoria: 'Pré-Treino',
    link_afiliado: 'https://www.integralmedica.com.br/huger-pre-treino-320g/p?tamanho=320g&sabor=Apple+Dream',
    marca: 'Integralmedica'
  }
];
