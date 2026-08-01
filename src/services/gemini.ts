import { GoogleGenAI } from "@google/genai";
import { Profile, Product } from "../types";

let aiClient: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("GEMINI_API_KEY environment variable is not configured. Falling back to rule-based recommendation engine.");
    return null;
  }
  
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

export async function generatePersonalizedAdvice(profile: Profile, products: Product[]): Promise<string> {
  const client = getGeminiClient();
  
  const prompt = `
Você é o Mentor Técnico e Nutricionista Chefe do PersonaLab.
Com base no perfil físico e objetivos do usuário abaixo, gere uma recomendação de suplementação e rotina extremamente profissional, motivadora e de alta performance.

PERFIL DO USUÁRIO:
- Sexo Biológico: ${profile.sexo === 'M' ? 'Masculino' : 'Feminino'}
- Idade: ${profile.idade} anos
- Altura: ${profile.altura} m
- Peso: ${profile.peso} kg
- Nível de Atividade: ${profile.atividade}
- Objetivo Principal: ${profile.objetivo}
- Dieta: ${profile.dieta}
${profile.gordura ? `- Percentual de Gordura: ${profile.gordura}%` : ''}

MÉTRICAS CALCULADAS:
- IMC: ${profile.imc}
- TMB (Taxa Metabólica Basal): ${profile.tmb} kcal
- TDEE (Gasto Energético Total Diário): ${profile.tdee} kcal

PRODUTOS DISPONÍVEIS NA NOSSA LINHA:
${products.map(p => `- ${p.nome}: ${p.descricao} (Categoria: ${p.categoria})`).join('\n')}

INSTRUÇÕES DE FORMATO:
1. Escreva em português do Brasil de forma premium, motivadora e polida.
2. Seja sucinto e direto (máximo de 3 parágrafos curtos + uma lista de pontos de ação).
3. Explique os cálculos de IMC, TMB e TDEE brevemente e como eles orientam o consumo calórico baseado na dieta (${profile.dieta}) e objetivo (${profile.objetivo}).
4. Recomende de 2 a 3 suplementos específicos da lista de produtos acima que combinem perfeitamente com o objetivo do usuário.
5. Adicione formatação Markdown limpa com títulos claros e elegantes.
`;

  if (!client) {
    // Elegant Rule-Based Fallback if API key is missing
    return generateFallbackAdvice(profile, products);
  }

  try {
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });
    
    return response.text || generateFallbackAdvice(profile, products);
  } catch (err: any) {
    console.error("Gemini Generation Error:", err);
    return generateFallbackAdvice(profile, products) + `\n\n*(Nota: O PersonaLab está utilizando o motor de recomendações local alternativo no momento)*`;
  }
}

function generateFallbackAdvice(profile: Profile, products: Product[]): string {
  const matchedGoalProducts = products.filter(p => p.objetivo === profile.objetivo);
  const matchedHealthProducts = products.filter(p => p.objetivo === 'saude');
  const recommendations = [...matchedGoalProducts, ...matchedHealthProducts].slice(0, 3);
  
  let objetivoText = "";
  switch(profile.objetivo) {
    case 'emagrecimento':
      objetivoText = "redução de gordura corporal, focado em déficit calórico saudável e preservação de massa magra.";
      break;
    case 'hipertrofia':
      objetivoText = "ganho de massa muscular, focado em superávit calórico controlado e síntese de proteínas.";
      break;
    case 'forca':
      objetivoText = "aumento de força explosiva e potência neuromuscular.";
      break;
    case 'performance':
      objetivoText = "otimização do condicionamento cardiorrespiratório e redução da fadiga durante treinos intensos.";
      break;
    case 'saude':
      objetivoText = "longevidade, equilíbrio metabólico e fortalecimento do sistema imune.";
      break;
  }

  return `### ⚡ Recomendação PersonaLab Premium (Engine Local)

Olá! Com base no seu perfil físico e no seu objetivo de **${profile.objetivo.toUpperCase()}**, nossa equipe científica estruturou um plano estratégico personalizado.

Seu gasto diário estimado (**TDEE**) é de **${profile.tdee} kcal**. Para seu objetivo de **${objetivoText}**, orientamos que ajuste sua ingestão calórica diária com base na sua dieta **${profile.dieta}**. Seu IMC atual de **${profile.imc}** serve como balizador para acompanhar sua evolução de composição corporal.

#### 💊 Suplementação Estratégica Recomendada:
${recommendations.map(p => `*   **${p.nome}** (${p.categoria}): ${p.descricao}`).join('\n')}

#### 🏃‍♂️ Recomendações Práticas:
1.  **Consumo de Água**: Consuma pelo menos 35ml de água por kg de peso corporal diariamente.
2.  **Ajuste da Dieta**: Siga um planejamento alinhado à sua dieta **${profile.dieta}**, priorizando macronutrientes limpos.
3.  **Regularidade**: Otimize os horários de ingestão de suplementos (ex: pré-treino 30 min antes da atividade e proteínas pós-treino).
`;
}
