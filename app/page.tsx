'use client';

import { useState } from 'react';

interface Citation {
  id: number;
  text: string;
  source: string;
  title: string;
}

interface QueryResult {
  answer: string;
  citations: Citation[];
  tokensUsed: number;
  cost: number;
  timing: {
    total: string;
    retrieval: string;
    rerank: string;
    llm: string;
  };
}

export default function Home() {
  const [text, setText] = useState('');
  const [title, setTitle] = useState('');
  const [source, setSource] = useState('');
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  const handleUpload = async () => {
    if (!text || !title || !source) {
      alert('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, title, source })
      });
      
      const data = await response.json();
      if (data.success) {
        setUploadStatus(`✅ Uploaded ${data.chunksCreated} chunks in ${data.processingTime}`);
        setText('');
        setTitle('');
        setSource('');
      } else {
        setUploadStatus('❌ Upload failed');
      }
    } catch (error) {
      setUploadStatus('❌ Upload error');
    }
    setLoading(false);
  };

  const handleQuery = async () => {
    if (!query) return;

    setLoading(true);
    try {
      const response = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Query error:', error);
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Mini RAG System</h1>
      
      <div className="section">
        <h2>📄 Upload Document</h2>
        <input
          type="text"
          placeholder="Document title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="Source (e.g., filename.pdf)"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="input"
        />
        <textarea
          placeholder="Paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="textarea"
        />
        <button onClick={handleUpload} disabled={loading} className="button">
          {loading ? 'Processing...' : 'Upload & Index'}
        </button>
        {uploadStatus && <p className="status">{uploadStatus}</p>}
      </div>

      <div className="section">
        <h2>🔍 Query</h2>
        <input
          type="text"
          placeholder="Ask a question..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input"
        />
        <button onClick={handleQuery} disabled={loading} className="button">
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {result && (
        <div className="section">
          <h2>📋 Answer</h2>
          <div className="answer">{result.answer}</div>
          
          <div className="metrics">
            <span>⏱️ {result.timing.total}</span>
            <span>🔢 {result.tokensUsed} tokens</span>
            <span>💰 ${result.cost.toFixed(6)}</span>
          </div>

          {result.citations.length > 0 && (
            <div>
              <h3>📚 Sources</h3>
              {result.citations.map((citation) => (
                <div key={citation.id} className="citation">
                  <strong>[{citation.id}]</strong> {citation.title} ({citation.source})
                  <p>{citation.text.substring(0, 200)}...</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        .container { max-width: 800px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif; }
        .section { margin: 30px 0; padding: 20px; border: 1px solid #ddd; border-radius: 8px; }
        .input, .textarea { width: 100%; padding: 10px; margin: 5px 0; border: 1px solid #ccc; border-radius: 4px; }
        .textarea { height: 150px; resize: vertical; }
        .button { padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
        .button:disabled { background: #ccc; }
        .answer { background: #f8f9fa; padding: 15px; border-radius: 4px; margin: 10px 0; }
        .metrics { display: flex; gap: 20px; margin: 10px 0; font-size: 14px; }
        .citation { background: #f1f1f1; padding: 10px; margin: 10px 0; border-radius: 4px; }
        .status { margin: 10px 0; font-weight: bold; }
        h1 { text-align: center; color: #333; }
        h2 { color: #555; }
      `}</style>
    </div>
  );
}