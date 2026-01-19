import { NextRequest, NextResponse } from 'next/server';
import { queryVectorDB } from '@/lib/vectordb';
import { rerank } from '@/lib/reranker';
import { generateAnswer } from '@/lib/llm';

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();
    
    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const startTime = Date.now();
    
    // Retrieve from vector DB
    const retrievalStart = Date.now();
    const vectorResults = await queryVectorDB(query, 20);
    const retrievalTime = Date.now() - retrievalStart;
    
    // Rerank results
    const rerankStart = Date.now();
    const rerankedResults = await rerank(query, vectorResults, 5);
    const rerankTime = Date.now() - rerankStart;
    
    // Generate answer with LLM
    const llmStart = Date.now();
    const answer = await generateAnswer(query, rerankedResults);
    const llmTime = Date.now() - llmStart;
    
    const totalTime = Date.now() - startTime;
    
    return NextResponse.json({
      ...answer,
      timing: {
        total: `${totalTime}ms`,
        retrieval: `${retrievalTime}ms`,
        rerank: `${rerankTime}ms`,
        llm: `${llmTime}ms`
      }
    });
  } catch (error) {
    console.error('Query error:', error);
    return NextResponse.json({ error: 'Failed to process query' }, { status: 500 });
  }
}