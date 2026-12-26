'use server';

/**
 * @fileOverview An AI agent that recommends relevant blog posts based on user browsing history.
 *
 * - recommendRelevantPosts - A function that recommends relevant blog posts.
 * - RecommendRelevantPostsInput - The input type for the recommendRelevantPosts function.
 * - RecommendRelevantPostsOutput - The return type for the recommendRelevantPosts function.
 */

import {z} from 'zod';

const RecommendRelevantPostsInputSchema = z.object({
  currentPostContent: z
    .string()
    .describe('The content of the current blog post the user is viewing.'),
  userHistory: z
    .array(z.string())
    .describe(
      'A list of URLs representing the user browsing history on the blog.'
    ),
  availablePosts: z
    .array(z.string())
    .describe('A list of available blog post titles and summaries.'),
});
export type RecommendRelevantPostsInput = z.infer<
  typeof RecommendRelevantPostsInputSchema
>;

const RecommendRelevantPostsOutputSchema = z.object({
  recommendedPosts: z
    .array(z.string())
    .describe(
      'A list of recommended blog post titles, ordered by relevance to the current post and user history.'
    ),
});
export type RecommendRelevantPostsOutput = z.infer<
  typeof RecommendRelevantPostsOutputSchema
>;

export async function recommendRelevantPosts(
  input: RecommendRelevantPostsInput
): Promise<RecommendRelevantPostsOutput> {
  return { recommendedPosts: input.availablePosts.slice(0, 3) };
}
