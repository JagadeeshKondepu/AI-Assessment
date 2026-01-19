import { Pinecone } from '@pinecone-database/pinecone';
import OpenAI from 'openai';
import { encoding_for_model } from 'tiktoken';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY! });

const INDEX_NAME = 'mini-rag-index';
const EMBEDDING_DIMENSION = 1536; // text-embedding-3-small dimension
const CHUNK_SIZE = 1000; // tokens
const CHUNK_OVERLAP = 100; // tokens (10% overlap)

export interface Chunk {
  id: string;
  text: string;
  metadata: {
    source: string;
    title: string;
    position: number;
  };
}

export async function chunkText(text: string, source: string, title: string): Promise<Chunk[]> {
  const encoder = encoding_for_model('gpt-3.5-turbo');
  const tokens = encoder.encode(text);
  const chunks: Chunk[] = [];
  
  for (let i = 0; i < tokens.length; i += CHUNK_SIZE - CHUNK_OVERLAP) {
    const chunkTokens = tokens.slice(i, i + CHUNK_SIZE);
    const chunkText = encoder.decode(chunkTokens);
    
    chunks.push({
      id: `${source}-${chunks.length}`,
      text: chunkText,
      metadata: {
        source,
        title,
        position: chunks.length
      }
    });
  }
  
  encoder.free();
  return chunks;
}

export async function embedChunks(chunks: Chunk[]) {
  const embeddings = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: chunks.map(c => c.text)
  });
  
  return chunks.map((chunk, i) => ({
    id: chunk.id,
    values: embeddings.data[i].embedding,
    metadata: {
      text: chunk.text,
      ...chunk.metadata
    }
  }));
}

export async function upsertToVectorDB(vectors: any[]) {
  const index = pinecone.index(INDEX_NAME);
  await index.upsert(vectors);
}

export async function queryVectorDB(query: string, topK: number = 10) {
  const embedding = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: query
  });
  
  const index = pinecone.index(INDEX_NAME);
  const results = await index.query({
    vector: embedding.data[0].embedding,
    topK,
    includeMetadata: true
  });
  
  return results.matches || [];
}