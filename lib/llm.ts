import OpenAI from 'openai';
import { RankedResult } from './reranker';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface AnswerWithCitations {
  answer: string;
  citations: Array<{
    id: number;
    text: string;
    source: string;
    title: string;
  }>;
  tokensUsed: number;
  cost: number;
}

export async function generateAnswer(query: string, context: RankedResult[]): Promise<AnswerWithCitations> {
  if (context.length === 0) {
    return {
      answer: "I don't have enough information to answer your question.",
      citations: [],
      tokensUsed: 0,
      cost: 0
    };
  }

  const contextText = context
    .map((item, i) => `[${i + 1}] ${item.text}`)
    .join('\n\n');

  const prompt = `Based on the following context, answer the question. Use inline citations [1], [2], etc. to reference the sources.

Context:
${contextText}

Question: ${query}

Answer:`;

  const response = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.1,
    max_tokens: 500
  });

  const tokensUsed = response.usage?.total_tokens || 0;
  const cost = tokensUsed * 0.000002; // GPT-3.5-turbo pricing

  return {
    answer: response.choices[0].message.content || '',
    citations: context.map((item, i) => ({
      id: i + 1,
      text: item.text,
      source: item.metadata.source,
      title: item.metadata.title
    })),
    tokensUsed,
    cost
  };
}