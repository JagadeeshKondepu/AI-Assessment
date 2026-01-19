#!/usr/bin/env node

console.log('🚀 Mini RAG Setup Guide');
console.log('========================');
console.log('');
console.log('1. Install dependencies:');
console.log('   npm install');
console.log('');
console.log('2. Set up API keys in .env.local:');
console.log('   cp .env.example .env.local');
console.log('   # Edit .env.local with your keys');
console.log('');
console.log('3. Create Pinecone index:');
console.log('   - Name: mini-rag-index');
console.log('   - Dimensions: 1536');
console.log('   - Metric: cosine');
console.log('');
console.log('4. Run development server:');
console.log('   npm run dev');
console.log('');
console.log('5. Open http://localhost:3000');
console.log('');
console.log('📚 Need API keys?');
console.log('- OpenAI: https://platform.openai.com/api-keys');
console.log('- Pinecone: https://app.pinecone.io/');
console.log('- Cohere: https://dashboard.cohere.ai/api-keys');
console.log('');
console.log('🚀 Ready to deploy? Push to GitHub and connect to Vercel!');