import { ai } from '@/ai/genkit';
import { defineFlow } from 'genkit/flow';
import { z } from 'zod';

export const dateRangeFlow = defineFlow(
  {
    name: 'dateRangeFlow',
    inputSchema: z.string(),
    outputSchema: z.object({
      from: z.string().describe('The start of the date range in ISO 8601 format'),
      to: z.string().describe('The end of the date range in ISO 8601 format'),
    }),
  },
  async (query) => {
    // In a real app, you might want to cache the current date or pass it in
    // to ensure consistency across multiple calls.
    const currentDate = new Date().toISOString();

    const llmResponse = await ai.generate({
      prompt: `Analyze the user's query "${query}" to determine a specific date range. The current date is ${currentDate}. Your response must be a JSON object with "from" and "to" keys, representing the start and end of the range in ISO 8601 format (YYYY-MM-DDTHH:mm:ss.sssZ).

Examples:
- "today": from should be the start of today, to should be the end of today.
- "past week": from should be 7 days ago, to should be now.
- "last 24 hours": from should be 24 hours ago, to should be now.
- "yesterday": from should be the start of yesterday, to should be the end of yesterday.
- "the month of June": from should be the start of June 1st of the current year, to should be the end of June 30th.
`,
      format: 'json',
      output: {
        schema: z.object({
          from: z.string().describe('The start of the date range in ISO 8601 format'),
          to: z.string().describe('The end of the date range in ISO 8601 format'),
        }),
      },
    });

    const output = llmResponse.output();
    if (!output) {
      throw new Error('AI failed to generate a date range.');
    }
    return output;
  }
);
