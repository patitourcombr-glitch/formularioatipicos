export interface TripDetails {
  schoolName: string;
  grade?: string; // Série/Ano
  date: string;
  destination: string;
}

export interface StudentProfile {
  name: string;
  age: string;
  birthday: string;
  photo: string | null; // Base64 string ou texto informativo
  communicationMethod: string;
  medications: string; // Uso de medicamentos
  likesToEat: string;
  dietaryRestrictions: string; // "O que NÃO posso comer"
  triggers: string; // "O que me deixa irritado"
  calmingStrategies: string; // "O que me ajuda a ficar calmo / feliz"
  hyperfocus: string; // Interesses restritos
  skills: string; // "O que já sei fazer"
  medicalReport: File | string | null; // Agora aceita string para mensagem de envio posterior
  
  // Dados dos Responsáveis
  guardianFatherName: string;
  guardianFatherPhone: string;
  guardianMotherName: string;
  guardianMotherPhone: string;
}

export interface AIAnalysisResult {
  summary: string;
  safetyAlerts: string[];
  engagementTips: string[];
}