'use server';

/**
 * @fileOverview Summarizes attack logs using AI to identify key trends and patterns.
 *
 * - summarizeAttackLog - A function that summarizes attack logs.
 * - SummarizeAttackLogInput - The input type for the summarizeAttackLog function.
 * - SummarizeAttackLogOutput - The return type for the summarizeAttackLog function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAttackLogInputSchema = z.object({
  attackLogs: z
    .string()
    .describe('The attack logs to summarize. This should be a string containing the logs.'),
});
export type SummarizeAttackLogInput = z.infer<typeof SummarizeAttackLogInputSchema>;

const SummarizeAttackLogOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the attack logs, highlighting key trends and patterns.'),
});
export type SummarizeAttackLogOutput = z.infer<typeof SummarizeAttackLogOutputSchema>;

export async function summarizeAttackLog(input: SummarizeAttackLogInput): Promise<SummarizeAttackLogOutput> {
  return summarizeAttackLogFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAttackLogPrompt',
  input: {schema: SummarizeAttackLogInputSchema},
  output: {schema: SummarizeAttackLogOutputSchema},
  prompt: `You are an AI assistant specialized in cybersecurity. Your task is to summarize attack logs and identify key trends and patterns.

  Attack Logs:
  {{attackLogs}}

  Provide a concise summary highlighting the most important aspects of the attack logs, including attack types, source IPs, and any notable patterns.`,
});

const summarizeAttackLogFlow = ai.defineFlow(
  {
    name: 'summarizeAttackLogFlow',
    inputSchema: SummarizeAttackLogInputSchema,
    outputSchema: SummarizeAttackLogOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
