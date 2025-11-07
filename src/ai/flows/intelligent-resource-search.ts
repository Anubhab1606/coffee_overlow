'use server';

/**
 * @fileOverview AI-powered resource search and recommendation flow.
 *
 * - intelligentResourceSearch - A function that performs the resource search and recommendation.
 * - IntelligentResourceSearchInput - The input type for the intelligentResourceSearch function.
 * - IntelligentResourceSearchOutput - The return type for the intelligentResourceSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentResourceSearchInputSchema = z.object({
  keywords: z.string().describe('Keywords for resource search.'),
  categories: z.string().describe('Categories to filter resources by.'),
  location: z.string().describe('Location to search for resources near.'),
  courseRegistrations: z
    .string()
    .describe('List of course registrations to recommend relevant resources.'),
});

export type IntelligentResourceSearchInput = z.infer<
  typeof IntelligentResourceSearchInputSchema
>;

const IntelligentResourceSearchOutputSchema = z.object({
  searchResults: z
    .string()
    .describe('Search results based on keywords, categories, and location.'),
  recommendedResources: z
    .string()
    .describe('Recommended resources based on course registrations.'),
});

export type IntelligentResourceSearchOutput = z.infer<
  typeof IntelligentResourceSearchOutputSchema
>;

export async function intelligentResourceSearch(
  input: IntelligentResourceSearchInput
): Promise<IntelligentResourceSearchOutput> {
  return intelligentResourceSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentResourceSearchPrompt',
  input: {schema: IntelligentResourceSearchInputSchema},
  output: {schema: IntelligentResourceSearchOutputSchema},
  prompt: `You are an AI assistant helping students find resources on campus.

Based on the following information, provide relevant search results and resource recommendations.

Keywords: {{{keywords}}}
Categories: {{{categories}}}
Location: {{{location}}}
Course Registrations: {{{courseRegistrations}}}

Provide search results that match the keywords, categories, and location.
Also, cross-reference listed resources with the student's course registrations and recommend study and lab materials.

Format the output as a JSON object with 'searchResults' and 'recommendedResources' fields.`,
});

const intelligentResourceSearchFlow = ai.defineFlow(
  {
    name: 'intelligentResourceSearchFlow',
    inputSchema: IntelligentResourceSearchInputSchema,
    outputSchema: IntelligentResourceSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
