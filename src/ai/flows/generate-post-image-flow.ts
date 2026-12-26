
'use server';
/**
 * @fileOverview An AI agent that generates images for blog posts.
 *
 * - generatePostImage - Generates an image based on a prompt or topic.
 * - GeneratePostImageInput - The input type for the generatePostImage function.
 * - GeneratePostImageOutput - The return type for the generatePostImage function.
 */

import {z} from 'zod';

const GeneratePostImageInputSchema = z.object({
  prompt: z.string().describe('The prompt or topic for the image to be generated.'),
});
export type GeneratePostImageInput = z.infer<typeof GeneratePostImageInputSchema>;

const GeneratePostImageOutputSchema = z.object({
  imageDataUri: z.string().optional().describe('The generated image as a data URI (e.g., data:image/png;base64,...), or undefined if generation failed.'),
  error: z.string().optional().describe('An error message if image generation failed.'),
});
export type GeneratePostImageOutput = z.infer<typeof GeneratePostImageOutputSchema>;

export async function generatePostImage(_input: GeneratePostImageInput): Promise<GeneratePostImageOutput> {
  return { error: 'AI generation is temporarily disabled. Add the image manually.' };
}
