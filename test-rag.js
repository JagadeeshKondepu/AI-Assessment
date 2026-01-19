// Simple test to verify the RAG pipeline
// Run with: node test-rag.js (after setting up .env.local)

const testDocument = {
  title: "AI Fundamentals",
  source: "test-doc.txt",
  text: "Artificial Intelligence (AI) is a broad field of computer science focused on creating systems that can perform tasks typically requiring human intelligence. Machine Learning (ML) is a subset of AI that enables computers to learn and improve from experience without being explicitly programmed."
};

const testQueries = [
  "What is Artificial Intelligence?",
  "How does Machine Learning relate to AI?",
  "What is the difference between AI and ML?"
];

console.log('🧪 RAG System Test');
console.log('==================');
console.log('');
console.log('Test Document:', testDocument.title);
console.log('Test Queries:', testQueries.length);
console.log('');
console.log('To test:');
console.log('1. Start the server: npm run dev');
console.log('2. Upload the test document via the UI');
console.log('3. Try the test queries');
console.log('4. Verify citations and timing metrics');
console.log('');
console.log('Expected: Answers with [1] citations referencing the uploaded document');