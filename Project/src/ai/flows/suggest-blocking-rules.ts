'use server';

/**
 * @fileOverview AI-powered blocking rule suggestion flow.
 *
 * - suggestBlockingRules - A function that suggests blocking rules based on detected attack patterns.
 * - SuggestBlockingRulesInput - The input type for the suggestBlockingRules function.
 * - SuggestBlockingRulesOutput - The return type for the suggestBlockingRules function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBlockingRulesInputSchema = z.object({
  attackType: z.string().describe('The type of attack detected (e.g., SQL Injection, XSS).'),
  sourceIp: z.string().describe('The source IP address of the attack.'),
  targetWebsite: z.string().describe('The target website of the attack.'),
  timestamp: z.string().describe('The timestamp of the attack.'),
  severityLevel: z.string().describe('The severity level of the attack (e.g., Critical, Warning).'),
  attackDescription: z.string().describe('A description of the attack detected.'),
});

export type SuggestBlockingRulesInput = z.infer<typeof SuggestBlockingRulesInputSchema>;

const SuggestBlockingRulesOutputSchema = z.object({
  suggestedRules: z.array(z.string()).describe('An array of suggested blocking rules to mitigate the attack.'),
  justification: z.string().describe('A justification for why the suggested rules are effective.'),
});

export type SuggestBlockingRulesOutput = z.infer<typeof SuggestBlockingRulesOutputSchema>;

export async function suggestBlockingRules(input: SuggestBlockingRulesInput): Promise<SuggestBlockingRulesOutput> {
  return suggestBlockingRulesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBlockingRulesPrompt',
  input: {schema: SuggestBlockingRulesInputSchema},
  output: {schema: SuggestBlockingRulesOutputSchema},
  prompt: `You are an expert cybersecurity administrator. Based on the following attack information, suggest a list of blocking rules to prevent similar attacks in the future. Also, include a justification for why the rules are effective.\n\nAttack Type: {{{attackType}}}\nSource IP: {{{sourceIp}}}\nTarget Website: {{{targetWebsite}}}\nTimestamp: {{{timestamp}}}\nSeverity Level: {{{severityLevel}}}\nAttack Description: {{{attackDescription}}}\n\nSuggested Blocking Rules:`,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const suggestBlockingRulesFlow = ai.defineFlow(
  {
    name: 'suggestBlockingRulesFlow',
    inputSchema: SuggestBlockingRulesInputSchema,
    outputSchema: SuggestBlockingRulesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
