import os
from pathlib import Path
from typing import Optional
from fastapi import FastAPI, Query, HTTPException
from dotenv import load_dotenv
from google import genai

try:
    from ai_service.ingestion import KnowledgeIngestionEngine
    from ai_service.router import QueryRouter, TargetDestination
    from ai_service.vector_store import PgVectorStore
except ModuleNotFoundError:
    from ingestion import KnowledgeIngestionEngine
    from router import QueryRouter, TargetDestination
    from vector_store import PgVectorStore

load_dotenv()

app = FastAPI(
    title="Event Management AI Service",
    description="Hybrid RAG & Query Routing Service for Event Management System",
    version="1.0.0"
)

# 1. Initialize Gemini Client
client = None
if os.getenv("GEMINI_API_KEY"):
    try:
        client = genai.Client()
    except Exception as e:
        print(f"[Warning] GenAI Client initialization failed: {e}")

# 2. Ingest Dataset & Initialize Router and PgVector Store
dataset_path = Path(__file__).parent / "event_manager_rag_dataset"
ingestion_engine = KnowledgeIngestionEngine(str(dataset_path))
ingested_docs = ingestion_engine.scan_and_ingest()

query_router = QueryRouter()
pg_vector_store = PgVectorStore(genai_client=client)


@app.get("/")
def home():
    """Health check and dataset ingestion statistics."""
    return {
        "service": "Event Management AI Service",
        "status": "Running Smoothly",
        "ingestion_summary": {
            "total_documents_ingested": len(ingested_docs),
            "dataset_directory": str(dataset_path),
            "categories": list(set(d.category for d in ingested_docs))
        }
    }


@app.get("/ask")
def ask_assistant(question: str = Query(..., description="The user query to answer")):
    """
    Intelligent assistant endpoint that routes queries:
    - RAG queries retrieve static knowledge context from ingested Markdown files.
    - PostgreSQL queries return a helpful explanation while database integration is pending.
    """
    try:
        # Route query intent first
        routing_decision = query_router.route_query(question)

        # CASE 1: Dynamic Data Query (PostgreSQL / REST API - Pending Backend Connection)
        if routing_decision.destination == TargetDestination.POSTGRES_DB_API:
            if client:
                db_prompt = f"""You are a warm, helpful Event Platform Assistant.
The user is asking a question that requires live, real-time application database context (such as live event listings, attendee counts, or user registrations):
User Question: "{question}"

Note: The application's PostgreSQL database API integration is currently under development and not yet connected.

Instructions:
1. Politely inform the user that this request requires live database information (such as real-time event schedules or attendee counts), which will be available once our PostgreSQL API endpoints are connected.
2. Offer to help them with any platform policies, cancellation rules, or operational guidelines in the meantime.
3. Keep your response conversational and friendly.
"""
                response = client.models.generate_content(
                    model='gemini-3.6-flash',
                    contents=db_prompt,
                )
                answer_text = response.text
            else:
                answer_text = (
                    "I understand you are asking for real-time event or registration data. "
                    "Our live PostgreSQL database integration is currently under development and not yet connected. "
                    "In the meantime, I'm happy to help you with any questions about platform policies, cancellation rules, or usage guidelines!"
                )

            return {
                "question": question,
                "routing_decision": routing_decision,
                "handler": "POSTGRES_DB_API",
                "database_status": "pending_implementation",
                "response": answer_text
            }

        # Retrieve matching static knowledge context for RAG
        matching_context = _retrieve_rag_context(routing_decision, question)

        # CASE 2: Static Knowledge Query or Conversational Inquiry (RAG Context + Gemini model)
        if client:
            prompt = f"""You are a warm, helpful, step-by-step Event Platform Assistant.

Instructions:
1. If the user is simply greeting you (e.g., 'hello', 'hi', 'hello assistant'), respond warmly and concisely (e.g., 'Hello! How can I help you today?'), asking them how you can assist them step by step. Do NOT list out all documentation topics or dump disclaimers unless specifically asked.
2. If the user asks a question about platform rules, cancellation policies, or usage guides, answer accurately using the documentation context provided below.
3. If the documentation context does not contain the answer to what the user asks, genuinely let them know you don't have that specific information in the guides and invite them to ask another question.

Documentation Context:
-----------------------
{matching_context}
-----------------------

User Question: {question}
"""
            response = client.models.generate_content(
                model='gemini-3.6-flash',
                contents=prompt,
            )
            answer_text = response.text
        else:
            # Fallback if GEMINI_API_KEY is not configured
            answer_text = (
                f"[RAG Context Retrieved Successfully]\n\n"
                f"Context snippet provided to LLM:\n{matching_context[:300]}...\n\n"
                f"(Configure GEMINI_API_KEY to receive full generative LLM answers)"
            )

        return {
            "question": question,
            "routing_decision": routing_decision,
            "handler": "RAG_VECTOR_STORE",
            "retrieved_context_bytes": len(matching_context),
            "response": answer_text
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


def _retrieve_rag_context(decision, question: str) -> str:
    """
    Helper method to aggregate relevant RAG docs.
    Attempts pgvector similarity search in PostgreSQL first, with fallback to metadata category matching.
    """
    # 1. Try vector similarity search in PostgreSQL pgvector
    vector_results = pg_vector_store.search_similar_documents(question, top_k=3)
    if vector_results:
        context_blocks = []
        for doc in vector_results:
            context_blocks.append(
                f"--- Document: {doc['title']} (Category: {doc['category']}, Similarity: {doc['similarity_score']:.2f}) ---\n{doc['content']}\n"
            )
        return "\n".join(context_blocks)

    # 2. Fallback: Category / Metadata matching if vector DB is offline or empty
    category = decision.suggested_rag_category
    relevant_docs = []

    if category and category != "general":
        relevant_docs = [d for d in ingested_docs if category in d.id or d.category == category]

    if not relevant_docs:
        relevant_docs = ingested_docs[:5]

    context_blocks = []
    for doc in relevant_docs:
        context_blocks.append(
            f"--- Document: {doc.title} (Category: {doc.category}) ---\n{doc.content}\n"
        )
    return "\n".join(context_blocks)
