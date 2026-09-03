import os
from typing import List, Dict, Any, Optional
import psycopg2
from pgvector.psycopg2 import register_vector
from google import genai

# ==============================================================================
# PGVECTOR STORE CONNECTOR & SIMILARITY SEARCH ENGINE
# ==============================================================================
"""
PGVECTOR INTEGRATION ARCHITECTURE:
----------------------------------
1. Embeddings Generation:
   - Model: 'text-embedding-004' (768 dimensions).
   - Generates high-precision dense vector representations for ingested Markdown docs.
2. PostgreSQL Storage:
   - Database: PostgreSQL with pgvector extension (`CREATE EXTENSION IF NOT EXISTS vector;`).
   - Table: `knowledge_embeddings` with HNSW cosine distance index (`vector_cosine_ops`).
3. Vector Retrieval (<=> Operator):
   - Cosine Distance Operator `<=>` computes vector similarity between query vector and doc vectors.
   - Retrieves the top-K semantically relevant documents for grounded RAG generation.
"""

class PgVectorStore:
    def __init__(self, db_url: Optional[str] = None, genai_client: Optional[genai.Client] = None):
        self.db_url = db_url or os.getenv("DATABASE_URL") or "postgresql://postgres:postgres@localhost:5432/events_db"
        self.client = genai_client
        self.embedding_model = "gemini-embedding-001"

    def get_connection(self):
        """Creates a PostgreSQL connection and registers pgvector adapter."""
        conn = psycopg2.connect(self.db_url)
        register_vector(conn)
        return conn

    def generate_embedding(self, text: str) -> Optional[List[float]]:
        """Generates a 768-dimensional vector embedding using Gemini gemini-embedding-001."""
        if not self.client:
            return None
        try:
            response = self.client.models.embed_content(
                model=self.embedding_model,
                contents=text,
                config={"output_dimensionality": 768}
            )
            if hasattr(response, 'embeddings') and response.embeddings:
                return response.embeddings[0].values
            elif hasattr(response, 'embedding') and hasattr(response.embedding, 'values'):
                return response.embedding.values
            return None
        except Exception as e:
            print(f"[PgVector Error] Failed to generate embedding: {e}")
            return None

    def sync_documents(self, documents: List[Any]) -> bool:
        """
        Generates vector embeddings for ingested documents and upserts them into PostgreSQL pgvector table.
        """
        if not self.client:
            print("[PgVector] Gemini client not provided. Skipping vector sync.")
            return False

        try:
            conn = self.get_connection()
            with conn.cursor() as cur:
                # Ensure extension and table exist
                cur.execute("CREATE EXTENSION IF NOT EXISTS vector;")
                cur.execute("""
                    CREATE TABLE IF NOT EXISTS knowledge_embeddings (
                        id VARCHAR(255) PRIMARY KEY,
                        title VARCHAR(255) NOT NULL,
                        category VARCHAR(100) NOT NULL,
                        file_path VARCHAR(255) NOT NULL,
                        content TEXT NOT NULL,
                        summary TEXT,
                        embedding vector(768),
                        updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
                    );
                """)
                
                print(f"[PgVector] Syncing {len(documents)} documents to PostgreSQL pgvector...")
                synced_count = 0

                for doc in documents:
                    # Generate embedding vector for document content
                    vector = self.generate_embedding(doc.content)
                    if vector is None:
                        continue

                    # Upsert document into PostgreSQL knowledge_embeddings table
                    cur.execute("""
                        INSERT INTO knowledge_embeddings (id, title, category, file_path, content, summary, embedding, updated_at)
                        VALUES (%s, %s, %s, %s, %s, %s, %s, CURRENT_TIMESTAMP)
                        ON CONFLICT (id) DO UPDATE SET
                            title = EXCLUDED.title,
                            category = EXCLUDED.category,
                            file_path = EXCLUDED.file_path,
                            content = EXCLUDED.content,
                            summary = EXCLUDED.summary,
                            embedding = EXCLUDED.embedding,
                            updated_at = CURRENT_TIMESTAMP;
                    """, (doc.id, doc.title, doc.category, doc.file_path, doc.content, doc.summary, vector))
                    synced_count += 1

                conn.commit()
                print(f"[PgVector] Successfully synced {synced_count} vector embeddings to PostgreSQL.")
                conn.close()
                return True
        except Exception as e:
            print(f"[PgVector Sync Error] Could not sync to PostgreSQL: {e}")
            return False

    def search_similar_documents(self, query_text: str, top_k: int = 3) -> List[Dict[str, Any]]:
        """
        Performs Cosine Vector Similarity Search in PostgreSQL using pgvector operator (<=>).
        """
        if not self.client:
            return []

        query_vector = self.generate_embedding(query_text)
        if not query_vector:
            return []

        try:
            conn = self.get_connection()
            with conn.cursor() as cur:
                # Cosine distance query: lower <=> distance means higher similarity
                cur.execute("""
                    SELECT id, title, category, content, summary, 
                           1 - (embedding <=> %s::vector) AS cosine_similarity
                    FROM knowledge_embeddings
                    ORDER BY embedding <=> %s::vector ASC
                    LIMIT %s;
                """, (query_vector, query_vector, top_k))

                results = []
                for row in cur.fetchall():
                    results.append({
                        "id": row[0],
                        "title": row[1],
                        "category": row[2],
                        "content": row[3],
                        "summary": row[4],
                        "similarity_score": float(row[5])
                    })

                conn.close()
                return results
        except Exception as e:
            print(f"[PgVector Search Error] Query failed: {e}")
            return []
