export const metadata = {
  title: 'Mini RAG System',
  description: 'A minimal RAG application with vector search and reranking',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}