export interface User {
  id: string;
  email: string;
  createdAt: string;
}

export type SexType = 'M' | 'F';
export type ActivityType = 'sedentario' | 'moderado' | 'ativo' | 'atleta';
export type GoalType = 'emagrecimento' | 'hipertrofia' | 'forca' | 'performance' | 'saude';
export type DietType = 'onivoro' | 'vegetariano' | 'vegano' | 'cetogenica' | 'outro';

export interface Profile {
  id?: string;
  userId: string;
  sexo: SexType;
  idade: number;
  altura: number; // in meters (e.g., 1.75)
  peso: number; // in kg (e.g., 85)
  atividade: ActivityType;
  gordura?: number; // optional fat percentage
  objetivo: GoalType;
  dieta: DietType;
  imc: number;
  tmb: number;
  tdee: number;
  updatedAt?: string;
}

export interface Product {
  id: string;
  nome: string;
  descricao: string;
  beneficios: string[];
  imagem: string;
  objetivo: GoalType;
  categoria: string;
  link_afiliado: string;
  marca?: string;
}

export interface RecommendationResponse {
  aiExplanation: string;
  recommendedProducts: string[]; // List of product IDs
}
