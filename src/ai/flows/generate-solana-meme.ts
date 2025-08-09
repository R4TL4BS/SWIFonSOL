// This is a server-side file.
'use server';

/**
 * @fileOverview Generates Solana-themed memes with the SWIF icon for easy sharing on X (Twitter).
 *
 * - generateSolanaMeme - A function that generates Solana-themed memes.
 * - GenerateSolanaMemeInput - The input type for the generateSolanaMeme function.
 * - GenerateSolanaMemeOutput - The return type for the generateSolanaMeme function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSolanaMemeInputSchema = z.object({
  topic: z.string().describe('The topic of the Solana meme.'),
});
export type GenerateSolanaMemeInput = z.infer<typeof GenerateSolanaMemeInputSchema>;

const GenerateSolanaMemeOutputSchema = z.object({
  memeText: z.string().describe('The generated meme text.'),
  memeImage: z.string().describe('The generated meme image as a data URI.'),
});
export type GenerateSolanaMemeOutput = z.infer<typeof GenerateSolanaMemeOutputSchema>;

export async function generateSolanaMeme(input: GenerateSolanaMemeInput): Promise<GenerateSolanaMemeOutput> {
  return generateSolanaMemeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSolanaMemePrompt',
  input: {schema: GenerateSolanaMemeInputSchema},
  output: {schema: GenerateSolanaMemeOutputSchema},
  prompt: `You are a meme generator specializing in creating humorous and engaging content about Solana.

  Generate a meme based on the following topic: {{{topic}}}.
  The meme should incorporate the SWIF icon (imagine a blue beanie wearing dog).
  The meme should be formatted to be suitable for sharing on X (Twitter) and promote the coin.

  Return both the meme text and a base64 data URI for the generated image of the meme.
`,
});

const generateSolanaMemeFlow = ai.defineFlow(
  {
    name: 'generateSolanaMemeFlow',
    inputSchema: GenerateSolanaMemeInputSchema,
    outputSchema: GenerateSolanaMemeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
