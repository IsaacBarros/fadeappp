import { GoogleGenAI } from '@google/genai';
import { GEMINI_CONFIG } from '@/config/geminiConfig';
import { File, Paths } from 'expo-file-system';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImageManipulator from 'expo-image-manipulator';
import { Buffer } from 'buffer';

export interface HaircutSuggestion {
  id: string;
  name: string;
  description: string;
  prompt: string; // Prompt usado para gerar a imagem
}

class GeminiService {
  private genAI: GoogleGenAI;

  constructor() {
    this.genAI = new GoogleGenAI({
      apiKey: GEMINI_CONFIG.apiKey,
    });
  }

  /**
   * Analisa a foto do cliente e retorna 3 sugestões de corte
   */
  async analyzeHairPhoto(imageUri: string): Promise<HaircutSuggestion[]> {
    try {
      console.log('[GeminiService] Analisando foto:', imageUri);

      // Converter imagem para base64
      const file = new File(imageUri);
      const arrayBuffer = await file.arrayBuffer();
      const base64Image = Buffer.from(arrayBuffer).toString('base64');

      // Usar modelo de visão com nova API
      const prompt = `Analise esta foto de rosto e sugira 3 cortes de cabelo modernos e adequados para o formato do rosto, tipo de cabelo e estilo da pessoa.

Para cada sugestão, forneça:
1. Nome do corte (ex: "Fade Moderno", "Undercut Clássico")
2. Descrição detalhada (2-3 linhas explicando o corte)
3. Um prompt detalhado em inglês para gerar uma imagem realista desse corte no rosto da pessoa

Retorne APENAS um JSON válido no seguinte formato:
{
  "suggestions": [
    {
      "name": "Nome do Corte",
      "description": "Descrição em português",
      "prompt": "Detailed English prompt for realistic image generation with this haircut on the person's face"
    }
  ]
}`;

      const result = await this.genAI.models.generateContent({
        model: GEMINI_CONFIG.models.vision,
        contents: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image,
            },
          },
          { text: prompt },
        ],
      });

      const text = result.text;
      
      if (!text) {
        throw new Error('Resposta vazia da IA');
      }
      
      console.log('[GeminiService] Resposta da análise:', text);

      // Extrair JSON da resposta
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Resposta inválida da IA');
      }

      const parsed = JSON.parse(jsonMatch[0]);
      
      // Adicionar IDs únicos
      const suggestions: HaircutSuggestion[] = parsed.suggestions.map(
        (s: any, index: number) => ({
          id: `suggestion-${Date.now()}-${index}`,
          name: s.name,
          description: s.description,
          prompt: s.prompt,
        })
      );

      return suggestions;
    } catch (error: any) {
      console.error('[GeminiService] Erro ao analisar foto:', error);
      throw new Error('Erro ao analisar foto: ' + error.message);
    }
  }

  /**
   * Gera uma imagem do corte escolhido aplicado no cliente
   */
  async generateHaircutImage(
    originalImageUri: string,
    suggestion: HaircutSuggestion
  ): Promise<string> {
    try {
      console.log('[GeminiService] Gerando imagem para:', suggestion.name);

      // Converter imagem original para base64
      const file = new File(originalImageUri);
      const arrayBuffer = await file.arrayBuffer();
      const base64Image = Buffer.from(arrayBuffer).toString('base64');

      // Prompt combinando a imagem original com a sugestão
      const fullPrompt = `Based on this person's face, create a photorealistic image showing them with this new haircut: ${suggestion.prompt}

IMPORTANT:
- Keep the person's facial features identical
- Only modify the hair/haircut
- Maintain the same lighting and photo quality
- Make it look natural and professional
- High quality, detailed, realistic`;

      const prompt = [
        { text: fullPrompt },
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
      ];

      const result = await this.genAI.models.generateContent({
        model: GEMINI_CONFIG.models.imageGeneration,
        contents: prompt,
      });
      
      if (!result.candidates || !result.candidates[0] || !result.candidates[0].content || !result.candidates[0].content.parts) {
        throw new Error('Resposta inválida da IA ao gerar imagem');
      }
      
      // Procurar por dados de imagem na resposta
      for (const part of result.candidates[0].content.parts) {
        if (part.text) {
          console.log('[GeminiService] Texto da resposta:', part.text);
        } else if (part.inlineData) {
          // Salvar imagem gerada no cache
          const generatedImageBase64 = part.inlineData.data;
          
          if (!generatedImageBase64) {
            continue;
          }
          
          const fileName = `haircut-${Date.now()}.jpg`;
          const filePath = `${FileSystem.documentDirectory}${fileName}`;
          
          // Salvar base64 usando API legacy
          await FileSystem.writeAsStringAsync(filePath, generatedImageBase64, {
            encoding: FileSystem.EncodingType.Base64,
          });

          console.log('[GeminiService] Imagem gerada salva em:', filePath);
          return filePath;
        }
      }

      throw new Error('Nenhuma imagem foi gerada pela IA');
    } catch (error: any) {
      console.error('[GeminiService] Erro ao gerar imagem:', error);
      throw new Error('Erro ao gerar preview: ' + error.message);
    }
  }
}

export default new GeminiService();
