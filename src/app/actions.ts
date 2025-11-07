'use server';

import { intelligentResourceSearch, IntelligentResourceSearchInput, IntelligentResourceSearchOutput } from '@/ai/flows/intelligent-resource-search';

export async function performSearch(input: IntelligentResourceSearchInput): Promise<IntelligentResourceSearchOutput> {
    try {
        const result = await intelligentResourceSearch(input);
        return result;
    } catch (error) {
        console.error("Error in performSearch action:", error);
        throw new Error("Failed to perform intelligent search.");
    }
}
