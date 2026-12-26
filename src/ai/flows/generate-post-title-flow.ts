'use server';
/**
 * @fileOverview An AI agent that generates blog post titles.
 *
 * - generatePostTitle - Generates blog post titles based on a topic or keywords.
 * - GeneratePostTitleInput - The input type for the generatePostTitle function.
 * - GeneratePostTitleOutput - The return type for the generatePostTitle function.
 */

import {z} from 'zod';

const GeneratePostTitleInputSchema = z.object({
  topic: z.string().describe('The main topic or subject for the blog post.'),
  keywords: z.array(z.string()).optional().describe('A list of keywords to incorporate or focus on.'),
  count: z.number().optional().default(3).describe('Number of title suggestions to generate.'),
});
export type GeneratePostTitleInput = z.infer<typeof GeneratePostTitleInputSchema>;

const GeneratePostTitleOutputSchema = z.object({
  titles: z.array(z.string()).describe('A list of generated blog post titles.'),
});
export type GeneratePostTitleOutput = z.infer<typeof GeneratePostTitleOutputSchema>;

export async function generatePostTitle(_input: GeneratePostTitleInput): Promise<GeneratePostTitleOutput> {
  throw new Error('AI generation is temporarily disabled. Edit the post manually.');
}
