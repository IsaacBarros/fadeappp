// Configuração do Google Gemini AI
export const GEMINI_CONFIG = {
  apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY || '',
  
  // Modelos disponíveis
  models: {
    vision: 'gemini-2.0-flash-exp', // Para análise de imagens
    imageGeneration: 'gemini-2.5-flash-image', // Para geração de imagens
  },
  
  // Configurações de geração
  generationConfig: {
    temperature: 0.9,
    topP: 1,
    topK: 32,
    maxOutputTokens: 4096,
  },
};

// Validação da API key
if (!GEMINI_CONFIG.apiKey) {
  console.error('⚠️ GEMINI_API_KEY não configurada! Adicione no arquivo .env');
}
