import { NextRequest, NextResponse } from 'next/server';
import { chunkText, embedChunks, upsertToVectorDB } from '@/lib/vectordb';

export async function POST(request: NextRequest) {
  try {
    const { text, title, source } = await request.json();
    
    if (!text || !title || !source) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const startTime = Date.now();
    
    // Chunk the text
    const chunks = await chunkText(text, source, title);
    
    // Generate embeddings
    const vectors = await embedChunks(chunks);
    
    // Upsert to vector database
    await upsertToVectorDB(vectors);
    
    const processingTime = Date.now() - startTime;
    
    return NextResponse.json({
      success: true,
      chunksCreated: chunks.length,
      processingTime: `${processingTime}ms`
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Failed to process document' }, { status: 500 });
  }
}