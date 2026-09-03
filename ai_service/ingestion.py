import os
import re
from pathlib import Path
from typing import List, Dict, Any, Optional
from dataclasses import dataclass, field

# ==============================================================================
# INGESTION & DATA ARCHITECTURE DESIGN LOGIC
# ==============================================================================
"""
DATA SPLITTING & ROUTING RATIONALE:
----------------------------------
1. KNOWLEDGE DOCUMENTS (RAG EMBEDDINGS):
   - Scope: Static rules, platform policies, FAQs, how-to guides, and usage instructions.
   - Examples: "What is the cancellation policy?", "How to filter events", "Community guidelines".
   - Structure: Small, self-contained Markdown files. Because these files are designed as modular 
     knowledge cards rather than huge text dumps, we do NOT perform aggressive arbitrary token 
     splitting (e.g. 500-token sliding windows). Chunking by whole document or major section 
     (# / ##) preserves complete semantic context for embeddings.
   - Storage Target: Vector Database / RAG Index (e.g. PgVector, ChromaDB, or Gemini In-Memory Context).

2. APPLICATION ENTITY DATA (POSTGRESQL DB / REST API):
   - Scope: Real-time dynamic state, transactional data, user-specific metrics, and live events.
   - Examples: "Find events happening tonight", "How many people registered for my event?", "My ticket balance".
   - Rationale for EXCLUDING from Embeddings:
     a) High Velocity & Mutability: Event attendee counts, schedules, and ticket availability change continuously.
        Embedding dynamic data results in instantly stale vectors.
     b) Relational & Aggregation Queries: "Events tonight" requires temporal filter (WHERE date = TODAY), 
        and "registrations count" requires exact math (COUNT(*)). Embeddings are fuzzy similarity lookups 
        and CANNOT guarantee accurate counting or exact date math.
     c) Security & Data Isolation: User-specific data (e.g., registered attendees) must enforce 
        Row-Level Security (RLS) or API authentication, which is harder to control in flat vector indexes.
   - Storage Target: PostgreSQL Database / Application API Endpoints.
"""

@dataclass
class KnowledgeDocument:
    """
    Represents an ingested knowledge document with extracted metadata.
    """
    id: str                             # Unique ID, e.g. "policies/cancellation_policy"
    title: str                          # Document title parsed from H1 tag or filename
    category: str                       # Category directory (e.g. policies, faq, usage, event_management)
    file_path: str                      # Relative file path
    content: str                        # Full markdown text
    summary: str                        # Concise preview/summary of content
    target_storage: str                 # "RAG_VECTOR_STORE" or "APPLICATION_API_REF"
    metadata: Dict[str, Any] = field(default_factory=dict)


class KnowledgeIngestionEngine:
    """
    Ingestion engine responsible for reading modular Markdown documents,
    extracting metadata, tagging domain target, and generating indexable knowledge units.
    """

    def __init__(self, dataset_dir: str):
        self.dataset_dir = Path(dataset_dir)
        self.documents: List[KnowledgeDocument] = []

    def scan_and_ingest(self) -> List[KnowledgeDocument]:
        """
        Scans the dataset directory recursively, processes each markdown file,
        extracts structural metadata, and tags appropriate storage target.
        """
        if not self.dataset_dir.exists():
            raise FileNotFoundError(f"Dataset directory not found: {self.dataset_dir}")

        self.documents = []

        # Recursively discover all Markdown knowledge documents
        for md_path in self.dataset_dir.glob("**/*.md"):
            doc = self._process_file(md_path)
            if doc:
                self.documents.append(doc)

        return self.documents

    def _process_file(self, md_path: Path) -> Optional[KnowledgeDocument]:
        """
        Processes an individual Markdown knowledge file.
        Extracts H1 headers, tags document category, and generates metadata.
        """
        try:
            relative_path = md_path.relative_to(self.dataset_dir)
            category = md_path.parent.name if md_path.parent != self.dataset_dir else "general"
            
            with open(md_path, "r", encoding="utf-8") as f:
                raw_text = f.read().strip()

            if not raw_text:
                return None

            # Clean placeholder text if present (e.g., "*This is AI generated...*")
            clean_text = self._clean_content(raw_text)

            # Extract Title from H1 (# Title) or convert filename
            title = self._extract_title(clean_text, md_path.stem)

            # Generate unique document ID
            doc_id = str(relative_path.with_suffix("")).replace(os.path.sep, "/")

            # Generate first-line summary for retrieval previews
            summary = self._generate_summary(clean_text)

            # Determine storage target and domain classification
            # Policy, FAQ, and Guide docs belong to RAG Vector Store
            target_storage = "RAG_VECTOR_STORE"

            metadata = {
                "source_file": str(relative_path),
                "category": category,
                "word_count": len(clean_text.split()),
                "is_rag_candidate": True,
                "requires_db_api": False
            }

            return KnowledgeDocument(
                id=doc_id,
                title=title,
                category=category,
                file_path=str(relative_path),
                content=clean_text,
                summary=summary,
                target_storage=target_storage,
                metadata=metadata
            )
        except Exception as e:
            print(f"[Ingestion Error] Failed to process {md_path}: {e}")
            return None

    def _clean_content(self, text: str) -> str:
        """Removes placeholder notices and standardizes formatting."""
        # Strip generic disclaimer footers if present
        text = re.sub(r"\*This is AI generated.*?\*", "", text, flags=re.IGNORECASE)
        return text.strip()

    def _extract_title(self, text: str, fallback_filename: str) -> str:
        """Extracts the first H1 Markdown heading (# Heading) or formats the filename."""
        h1_match = re.search(r"^#\s+(.+)$", text, re.MULTILINE)
        if h1_match:
            return h1_match.group(1).strip()
        # Fallback: format filename (e.g. "cancellation_policy" -> "Cancellation Policy")
        return fallback_filename.replace("_", " ").title()

    def _generate_summary(self, text: str) -> str:
        """Generates a brief summary line from content body."""
        lines = [line.strip() for line in text.split("\n") if line.strip() and not line.startswith("#")]
        if lines:
            first_line = lines[0]
            return first_line if len(first_line) <= 120 else first_line[:117] + "..."
        return "No content preview available."

    def get_knowledge_catalog(self) -> List[Dict[str, Any]]:
        """
        Returns a simplified catalog of available RAG knowledge documents.
        Useful for system prompts, agent tool definitions, or routing context.
        """
        return [
            {
                "id": doc.id,
                "title": doc.title,
                "category": doc.category,
                "summary": doc.summary,
                "file_path": doc.file_path,
                "target": doc.target_storage
            }
            for doc in self.documents
        ]


# Direct execution script for verification & dataset indexing
if __name__ == "__main__":
    base_dir = Path(__file__).parent / "event_manager_rag_dataset"
    print(f"--- Ingesting Knowledge Dataset from: {base_dir} ---")
    
    engine = KnowledgeIngestionEngine(str(base_dir))
    docs = engine.scan_and_ingest()
    
    print(f"\nSuccessfully ingested {len(docs)} knowledge documents:")
    for doc in docs:
        print(f" - [{doc.category.upper()}] {doc.title} (ID: {doc.id}) -> Target: {doc.target_storage}")
    
    print("\n--- Ingestion logic verified successfully ---")
