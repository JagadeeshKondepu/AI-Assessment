import { CohereClient } from 'cohere-ai';

const cohere = new CohereClient({ token: process.env.COHERE_API_KEY });

export interface RankedResult {
  text: string;
  score: number;
  metadata: any;
}

export async function rerank(query: string, documents: any[], topK: number = 5): Promise<RankedResult[]> {
  const texts = documents.map(doc => doc.metadata?.text || '');
  
  const response = await cohere.rerank({
    model: 'rerank-english-v3.0',
    query,
    documents: texts,
    topK
  });
  
  return response.results.map(result => ({
    text: texts[result.index],
    score: result.relevanceScore,
    metadata: documents[result.index].metadata
  }));
}