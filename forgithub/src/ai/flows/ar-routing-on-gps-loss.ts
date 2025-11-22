'use server';
/**
 * @fileOverview Recalculates AR routes when GPS signal is lost using an on-device LLM.
 *
 * - recalculateRouteOnGpsLoss - A function that handles the route recalculation process.
 * - RecalculateRouteOnGpsLossInput - The input type for the recalculateRouteOnGpsLoss function.
 * - RecalculateRouteOnGpsLossOutput - The return type for the recalculateRouteOnGpsLoss function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecalculateRouteOnGpsLossInputSchema = z.object({
  currentLocationDescription: z.string().describe('A description of the user\'s current location, including nearby landmarks and features.'),
  destinationDescription: z.string().describe('A description of the destination the user is trying to reach.'),
  previousRouteInstructions: z.string().describe('The last known route instructions before GPS signal loss.'),
});
export type RecalculateRouteOnGpsLossInput = z.infer<typeof RecalculateRouteOnGpsLossInputSchema>;

const RecalculateRouteOnGpsLossOutputSchema = z.object({
  newRouteInstructions: z.string().describe('The new route instructions to guide the user to the destination, based on the current location description.'),
  estimatedDistanceMeters: z.number().describe('The estimated distance in meters to the destination using the new route.'),
  estimatedTravelTimeSeconds: z.number().describe('The estimated travel time in seconds to the destination using the new route.'),
});
export type RecalculateRouteOnGpsLossOutput = z.infer<typeof RecalculateRouteOnGpsLossOutputSchema>;

export async function recalculateRouteOnGpsLoss(input: RecalculateRouteOnGpsLossInput): Promise<RecalculateRouteOnGpsLossOutput> {
  return recalculateRouteOnGpsLossFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recalculateRouteOnGpsLossPrompt',
  input: {schema: RecalculateRouteOnGpsLossInputSchema},
  output: {schema: RecalculateRouteOnGpsLossOutputSchema},
  prompt: `You are an expert navigation assistant. The user has lost GPS signal and needs new route instructions to reach their destination.

Based on the following information, provide clear and concise route instructions, estimate the distance in meters, and estimate the travel time in seconds. Be as accurate as possible.

Current Location: {{{currentLocationDescription}}}
Destination: {{{destinationDescription}}}
Previous Route Instructions: {{{previousRouteInstructions}}}

New Route Instructions:`,
});

const recalculateRouteOnGpsLossFlow = ai.defineFlow(
  {
    name: 'recalculateRouteOnGpsLossFlow',
    inputSchema: RecalculateRouteOnGpsLossInputSchema,
    outputSchema: RecalculateRouteOnGpsLossOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
