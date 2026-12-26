'use server';

export type TestBasicGenerationOutput = { generatedText: string; success: boolean };

export async function testBasicGeneration(): Promise<TestBasicGenerationOutput> {
  return { generatedText: 'AI generation is temporarily disabled.', success: false };
}
