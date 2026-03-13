'use server';
/**
 * @fileOverview A GenAI-powered narrator that generates immersive, fantasy-themed narrative snippets
 * for significant in-game events like season changes, new building unlocks, or building upgrades.
 *
 * - genAiEventNarrator - A function that generates narrative snippets based on game events.
 * - GenAiEventNarratorInput - The input type for the genAiEventNarrator function.
 * - GenAiEventNarratorOutput - The return type for the genAiEventNarrator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenAiEventNarratorInputSchema = z.object({
  eventType: z.enum(['season-change', 'building-unlock', 'building-upgrade']).describe('The type of in-game event.'),
  eventDetails: z.union([
    z.object({
      season: z.enum(['Spring', 'Summer', 'Autumn', 'Winter']).describe('The current season.'),
      year: z.number().int().positive().describe('The current year in the game.'),
    }).describe('Details for a season-change event.'),
    z.object({
      buildingName: z.string().describe('The name of the new building.'),
      buildingType: z.string().describe('The type of the new building (e.g., "mine", "house").'),
      era: z.string().describe('The game era when the building is unlocked (e.g., "Bronze Age").'),
    }).describe('Details for a building-unlock event.'),
    z.object({
      buildingName: z.string().describe('The name of the building being upgraded.'),
      buildingType: z.string().describe('The type of the building being upgraded.'),
      currentLevel: z.number().int().positive().describe('The previous level of the building.'),
      newLevel: z.number().int().positive().describe('The new level of the building.'),
    }).describe('Details for a building-upgrade event.'),
  ]).describe('Specific details pertaining to the event type.'),
});
export type GenAiEventNarratorInput = z.infer<typeof GenAiEventNarratorInputSchema>;

const GenAiEventNarratorOutputSchema = z.object({
  narrativeSnippet: z.string().describe('A fantasy-themed narrative snippet for the in-game event.'),
});
export type GenAiEventNarratorOutput = z.infer<typeof GenAiEventNarratorOutputSchema>;

export async function genAiEventNarrator(input: GenAiEventNarratorInput): Promise<GenAiEventNarratorOutput> {
  return genAiEventNarratorFlow(input);
}

const narratorPrompt = ai.definePrompt({
  name: 'eventNarratorPrompt',
  input: { schema: z.object({ eventDescription: z.string() }) }, // Simplified input to prompt
  output: { schema: GenAiEventNarratorOutputSchema },
  prompt: `You are a master storyteller for the game Mythos Metropolis. Generate a short, immersive, fantasy-themed narrative snippet (2-3 sentences) describing the following in-game event. Focus on evoking the atmosphere and world of the game, akin to ancient lore or a weathered chronicle. The game world is inspired by fantasy maps like Skyrim, with resources like wood, stone, bronze, and gold. The narrative should fit a dark scheme with earthy, rich tones.

Event details: {{{eventDescription}}}`,
});

const genAiEventNarratorFlow = ai.defineFlow(
  {
    name: 'genAiEventNarratorFlow',
    inputSchema: GenAiEventNarratorInputSchema,
    outputSchema: GenAiEventNarratorOutputSchema,
  },
  async (input) => {
    let eventDescription: string;

    switch (input.eventType) {
      case 'season-change':
        const seasonDetails = input.eventDetails as z.infer<typeof GenAiEventNarratorInputSchema>['eventDetails'][0];
        eventDescription = `The land transitions into the season of ${seasonDetails.season} in the year ${seasonDetails.year}.`;
        break;
      case 'building-unlock':
        const unlockDetails = input.eventDetails as z.infer<typeof GenAiEventNarratorInputSchema>['eventDetails'][1];
        eventDescription = `A new building, the ${unlockDetails.buildingName} (a ${unlockDetails.buildingType}), has been unveiled in the era of ${unlockDetails.era}.`;
        break;
      case 'building-upgrade':
        const upgradeDetails = input.eventDetails as z.infer<typeof GenAiEventNarratorInputSchema>['eventDetails'][2];
        eventDescription = `The ${upgradeDetails.buildingName} (a ${upgradeDetails.buildingType}) has been upgraded from level ${upgradeDetails.currentLevel} to level ${upgradeDetails.newLevel}.`;
        break;
      default:
        eventDescription = 'An unspecified event has occurred.';
        break;
    }

    const { output } = await narratorPrompt({ eventDescription });
    return output!;
  }
);
