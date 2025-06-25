'use server';

import {
  personalizeRenovationRecommendations,
  PersonalizeRenovationRecommendationsInput,
} from '@/ai/flows/personalize-renovation-recommendations';

interface FormState {
  recommendations: string[];
  error?: string;
}

export async function getPersonalizedRecommendations(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const photoDataUri = formData.get('photoDataUri') as string;
  const stylePreferences = formData.get('stylePreferences') as string;

  if (!photoDataUri || !stylePreferences) {
    return { recommendations: [], error: 'Por favor, forneça uma imagem e as suas preferências.' };
  }
  
  try {
    const input: PersonalizeRenovationRecommendationsInput = {
      photoDataUri,
      stylePreferences,
    };
    
    const result = await personalizeRenovationRecommendations(input);
    
    if (result.recommendations && result.recommendations.length > 0) {
      return { recommendations: result.recommendations, error: undefined };
    } else {
      return { recommendations: [], error: 'Não foi possível gerar recomendações. Tente novamente com outra imagem ou descrição.' };
    }

  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'Ocorreu um erro desconhecido.';
    return { recommendations: [], error: `Erro ao processar o pedido: ${errorMessage}` };
  }
}
