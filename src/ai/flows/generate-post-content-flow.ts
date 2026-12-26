'use server';
/**
 * @fileOverview An AI agent that generates blog post content.
 *
 * - generatePostContent - Generates blog post content based on a title or topic.
 * - GeneratePostContentInput - The input type for the generatePostContent function.
 * - GeneratePostContentOutput - The return type for the generatePostContent function.
 */

import {z} from 'zod';

const GeneratePostContentInputSchema = z.object({
  title: z.string().describe('The title of the blog post for which to generate content.'),
  topic: z.string().optional().describe('The main topic or subject, if different or more detailed than the title.'),
  keywords: z.array(z.string()).optional().describe('A list of keywords to incorporate or focus on.'),
  length: z.enum(['short', 'medium', 'long']).optional().default('medium').describe('Desired length of the content (e.g., short paragraph, medium article, long detailed post).'),
  outputFormat: z.enum(['plaintext', 'markdown_basic']).default('plaintext').describe('Desired output format for the content.'),
});
export type GeneratePostContentInput = z.infer<typeof GeneratePostContentInputSchema>;

const GeneratePostContentOutputSchema = z.object({
  content: z.string().describe('The generated blog post content.'),
});
export type GeneratePostContentOutput = z.infer<typeof GeneratePostContentOutputSchema>;

export async function generatePostContent(_input: GeneratePostContentInput): Promise<GeneratePostContentOutput> {
  throw new Error('AI generation is temporarily disabled. Edit the post manually.');
}
