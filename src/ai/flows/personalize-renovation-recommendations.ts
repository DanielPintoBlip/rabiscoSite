// use server'

/**
 * @fileOverview AI-powered tool that personalizes recommendations for interior renovation services based on uploaded images of existing spaces and user-defined style preferences.
 *
 * - personalizeRenovationRecommendations - A function that handles the personalization process.
 * - PersonalizeRenovationRecommendationsInput - The input type for the personalizeRenovationRecommendations function.
 * - PersonalizeRenovationRecommendationsOutput - The return type for the personalizeRenovationRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeRenovationRecommendationsInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the user's current space, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  stylePreferences: z.string().describe('The user-defined style preferences.'),
});

export type PersonalizeRenovationRecommendationsInput = z.infer<typeof PersonalizeRenovationRecommendationsInputSchema>;

const PersonalizeRenovationRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('Personalized recommendations for interior renovation services.'),
});

export type PersonalizeRenovationRecommendationsOutput = z.infer<typeof PersonalizeRenovationRecommendationsOutputSchema>;

export async function personalizeRenovationRecommendations(input: PersonalizeRenovationRecommendationsInput): Promise<PersonalizeRenovationRecommendationsOutput> {
  return personalizeRenovationRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeRenovationRecommendationsPrompt',
  input: {schema: PersonalizeRenovationRecommendationsInputSchema},
  output: {schema: PersonalizeRenovationRecommendationsOutputSchema},
  prompt: `You are an AI-powered interior design assistant. Based on the image of the current space and the user's style preferences, provide personalized recommendations for interior renovation services.

Current Space Photo: {{media url=photoDataUri}}
Style Preferences: {{{stylePreferences}}}

Recommendations:`, // Corrected Handlebars syntax
});

const personalizeRenovationRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizeRenovationRecommendationsFlow',
    inputSchema: PersonalizeRenovationRecommendationsInputSchema,
    outputSchema: PersonalizeRenovationRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
