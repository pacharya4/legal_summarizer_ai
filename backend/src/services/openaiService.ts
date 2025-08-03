import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const summarizeText = async (text: string): Promise<string> => {
  try {
    const prompt = `You are a legal assistant. Summarize the following contract into bullet points and highlight any vague, risky, or unusual clauses:\n\n${text.slice(0, 4000)}\n\nSummary:`;

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.2,
    });

    return response.choices[0].message?.content || 'No summary generated.';
  } catch (error: any) {
    console.error('❌ OpenAI API Error:', error?.message || error);
    return 'Error: Failed to generate summary.';
  }
};
