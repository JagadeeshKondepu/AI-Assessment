# Mini RAG System

A minimal Retrieval-Augmented Generation (RAG) application that allows users to upload documents, store them in a vector database, and query them with intelligent retrieval and reranking.

## 🏗️ Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Next.js API    │    │  External APIs  │
│   (React)       │◄──►│   Routes         │◄──►│                 │
│                 │    │                  │    │ • OpenAI        │
│ • Upload UI     │    │ • /api/upload    │    │ • Pinecone      │
│ • Query UI      │    │ • /api/query     │    │ • Cohere        │
│ • Results UI    │    │                  │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │   RAG Pipeline   │
                       │                  │
                       │ 1. Chunking      │
                       │ 2. Embedding     │
                       │ 3. Vector Store  │
                       │ 4. Retrieval     │
                       │ 5. Reranking     │
                       │ 6. LLM Answer    │
                       └──────────────────┘
```

## 🔧 Technical Stack

- **Frontend:** Next.js 14 with React
- **Vector Database:** Pinecone (hosted)
- **Embeddings:** OpenAI text-embedding-3-small (1536 dimensions)
- **Chunking:** 1000 tokens with 100 token overlap (10%)
- **Retriever:** Top-20 similarity search
- **Reranker:** Cohere Rerank v3.0 (top-5)
- **LLM:** OpenAI GPT-3.5-turbo
- **Hosting:** Vercel

## 📊 Configuration Details

### Vector Database
- **Provider:** Pinecone
- **Index Name:** `mini-rag-index`
- **Dimensions:** 1536
- **Metric:** Cosine similarity
- **Upsert Strategy:** Batch upsert with metadata

### Chunking Strategy
- **Size:** 1000 tokens
- **Overlap:** 100 tokens (10%)
- **Tokenizer:** tiktoken (GPT-3.5-turbo)
- **Metadata:** source, title, position

### Retrieval & Reranking
- **Initial Retrieval:** Top-20 from vector DB
- **Reranker:** Cohere rerank-english-v3.0
- **Final Results:** Top-5 after reranking
- **Citation Format:** Inline [1], [2] references

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- API keys for OpenAI, Pinecone, and Cohere

### Setup
1. Clone and install dependencies:
```bash
git clone <repo-url>
cd mini-rag
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your API keys
```

3. Create Pinecone index:
```bash
# In Pinecone console, create index:
# Name: mini-rag-index
# Dimensions: 1536
# Metric: cosine
```

4. Run development server:
```bash
npm run dev
```

5. Open http://localhost:3000

### Usage
1. **Upload:** Paste text, add title/source, click "Upload & Index"
2. **Query:** Enter question, click "Search"
3. **Review:** See answer with citations and performance metrics

## 📈 Performance Metrics

The app displays:
- **Response Time:** Total, retrieval, rerank, LLM breakdown
- **Token Usage:** Total tokens consumed
- **Cost Estimate:** Approximate API costs
- **Citations:** Source references with snippets

## 🧪 Evaluation

See `evaluation.md` for the 5-question gold standard dataset and success criteria. The system targets 80%+ accuracy with proper citations.

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables
```
OPENAI_API_KEY=sk-...
PINECONE_API_KEY=...
PINECONE_ENVIRONMENT=...
COHERE_API_KEY=...
```

## 📝 Remarks

### Limitations & Tradeoffs
- **Free Tier Limits:** Using free tiers may hit rate limits
- **Chunking:** Fixed token-based chunking; semantic chunking could improve quality
- **Reranking:** Limited to 5 results to balance quality vs. speed
- **Storage:** No persistent document management UI
- **Evaluation:** Manual evaluation; automated metrics would be better

### Future Improvements
- Semantic chunking with sentence boundaries
- Hybrid search (keyword + vector)
- Document management interface
- Automated evaluation pipeline
- Cost optimization with smaller models

## 🔗 Links

- **Live Demo:** [Deployed URL]
- **GitHub:** [Repository URL]
- **Resume:** [Your Resume Link]

## 📄 License

MIT License