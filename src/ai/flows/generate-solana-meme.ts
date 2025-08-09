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

const memeIdeaSchema = z.object({
    memeText: z.string().describe('The text for the meme.'),
    imagePrompt: z.string().describe('A detailed prompt for an image generation model to create a visual for the meme.'),
});

const memeGenerationPrompt = ai.definePrompt({
    name: 'memeGenerationPrompt',
    input: { schema: GenerateSolanaMemeInputSchema },
    output: { schema: memeIdeaSchema },
    prompt: `
      You are a creative assistant that generates meme text and a highly detailed image prompt for the Solana token SWIF.
      The meme must be about the provided topic, promote the SWIF token ($SWIF), and should be suitable for sharing on X (Twitter).
      The tone should be humorous, unapologetic, and resonate with the crypto community.
      Crucially, the main character of the meme MUST ALWAYS be the SWIF mascot: a smiling poop emoji 💩 wearing cool black sunglasses 🕶️ and a blue and orange beanie.
      Integrate this mascot into the user's topic in a funny and clever way that promotes SWIF.

      Topic: {{{topic}}}

      First, generate short, witty meme text that fits the scenario.
      Then, create a very detailed image prompt for an image generation model. This prompt must describe the scene, the mascot's specific action and expression, the background, colors, and overall art style. The prompt MUST feature "A smiling poop emoji wearing cool black sunglasses and a blue and orange beanie" as the main subject and specify a 1:1 square aspect ratio.
    `,
});


const generateSolanaMemeFlow = ai.defineFlow(
  {
    name: 'generateSolanaMemeFlow',
    inputSchema: GenerateSolanaMemeInputSchema,
    outputSchema: GenerateSolanaMemeOutputSchema,
  },
  async (input) => {
    const memeIdea = await memeGenerationPrompt(input);
    const memeIdeaOutput = memeIdea.output!;

    const { media } = await ai.generate({
        model: 'googleai/gemini-2.0-flash-preview-image-generation',
        prompt: memeIdeaOutput.imagePrompt,
        config: {
          responseModalities: ['TEXT', 'IMAGE'],
        },
    });

    if (!media) {
      throw new Error('Image generation failed to return media.');
    }

    return {
      memeText: memeIdeaOutput.memeText,
      memeImage: media.url,
    };
  }
);
