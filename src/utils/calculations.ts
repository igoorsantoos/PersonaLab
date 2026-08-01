import { SexType, ActivityType } from '../types';

export function calculateIMC(peso: number, altura: number): number {
  if (altura <= 0) return 0;
  return Number((peso / (altura * altura)).toFixed(2));
}

export function calculateTMB(peso: number, altura: number, idade: number, sexo: SexType): number {
  // Mifflin-St Jeor Equation
  // altura in meters, but the formula requires centimeters
  const alturaCm = altura * 100;
  if (sexo === 'M') {
    return Number((10 * peso + 6.25 * alturaCm - 5 * idade + 5).toFixed(0));
  } else {
    return Number((10 * peso + 6.25 * alturaCm - 5 * idade - 161).toFixed(0));
  }
}

export function calculateTDEE(tmb: number, atividade: ActivityType): number {
  let multiplier = 1.2;
  switch (atividade) {
    case 'sedentario':
      multiplier = 1.2;
      break;
    case 'moderado':
      multiplier = 1.375;
      break;
    case 'ativo':
      multiplier = 1.55;
      break;
    case 'atleta':
      multiplier = 1.725;
      break;
  }
  return Number((tmb * multiplier).toFixed(0));
}
