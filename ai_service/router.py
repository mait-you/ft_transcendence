import re
from typing import Dict, Any, List, Optional
from dataclasses import dataclass
from enum import Enum

# QUERY ROUTING LOGIC & INTENT CLASSIFICATION
"""
WHY ROUTING IS NECESSARY FOR MODERN RAG APPLICATIONS:
------------------------------------------------------
A common pitfall in AI services is treating Vector RAG as a universal database for ALL user questions.
Vector similarity search performs poorly or fails completely when handling:
1. Real-Time Temporal Queries: ("events happening tonight", "what's scheduled for tomorrow")
   -> Vector embeddings lack real-time date context and cannot evaluate dynamic date ranges.
2. Relational Aggregations: ("how many attendees registered?", "total revenue for event X")
   -> Embeddings do not perform exact math or database counts.
3. Transactional & User-Specific State: ("my registered events", "my ticket QR code")
   -> Embedding user privacy data into a shared vector index creates critical security vulnerabilities.

ROUTING DESTINATIONS:
---------------------
- RAG_VECTOR_STORE: Static knowledge docs (policies, FAQs, usage guides, general rules).
- POSTGRES_DB_API: Dynamic app entity data (real-time event listings, registration counts, user state).
- HYBRID: Combination of policy check (RAG) + dynamic data fetch (PostgreSQL/API).
"""

class TargetDestination(str, Enum):
    RAG_VECTOR_STORE = "RAG_VECTOR_STORE"
    POSTGRES_DB_API = "POSTGRES_DB_API"
    HYBRID = "HYBRID"


@dataclass
class QueryRoutingDecision:
    query: str
    destination: TargetDestination
    reasoning: str
    suggested_api_endpoint: Optional[str] = None
    suggested_rag_category: Optional[str] = None
    extracted_parameters: Dict[str, Any] = None


class QueryRouter:
    """
    Analyzes incoming user prompts and routes them to either:
    1. RAG Vector Engine (for static markdown knowledge)
    2. Application Database / REST API (for dynamic state & real-time queries)
    3. Hybrid (combining both static rules and dynamic data)
    """

    def __init__(self):
        # Pattern rules for dynamic database / REST API queries
        self.db_patterns = [
            # Temporal queries ("tonight", "today", "this weekend")
            (r"\b(tonight|today|tomorrow|this weekend|next week|right now)\b", "GET /api/events?timeframe={timeframe}"),
            # Aggregations ("how many registered", "number of attendees", "count")
            (r"\b(how many|count|number of|total|registered for my event|attendance)\b", "GET /api/events/{event_id}/registrations/count"),
            # User specific data ("my event", "my tickets", "my profile")
            (r"\b(my events?|my tickets?|my registrations?|my account balance)\b", "GET /api/users/me/events"),
            # Direct search for specific live listings ("find events in", "events near me")
            (r"\b(find events|events happening|upcoming events|available tickets)\b", "GET /api/events/search")
        ]

        # Pattern rules for static RAG policy/knowledge queries
        self.rag_patterns = [
            (r"\b(cancellation|cancellations|cancel policy|refund|refunds|policy|policies)\b", "policies/cancellation_policy"),
            (r"\b(community guidelines|rules|terms|code of conduct|guidelines)\b", "policies/community_guidelines"),
            (r"\b(how to|how do i|search events|how to edit|guidance|usage|instructions)\b", "usage"),
            (r"\b(faq|frequently asked|what is|how does.*work)\b", "faq")
        ]

    def route_query(self, query: str) -> QueryRoutingDecision:
        """
        Main entry point for routing user requests.
        Evaluates input query against dynamic intent rules and returns a structured routing decision.
        """
        query_clean = query.strip().lower()

        # Check for dynamic database / API triggers
        db_match = self._check_db_intent(query_clean)
        # Check for static RAG knowledge triggers
        rag_match = self._check_rag_intent(query_clean)

        # 1. HYBRID CASE: Query touches both dynamic state AND policy
        if db_match and rag_match:
            return QueryRoutingDecision(
                query=query,
                destination=TargetDestination.HYBRID,
                reasoning="Query requests real-time application data AND policy rules. Requires fetching DB state and augmenting with RAG policy context.",
                suggested_api_endpoint=db_match["endpoint"],
                suggested_rag_category=rag_match["category"],
                extracted_parameters={"detected_intent": "hybrid_data_and_policy"}
            )

        # 2. DYNAMIC DATABASE / API CASE
        if db_match:
            return QueryRoutingDecision(
                query=query,
                destination=TargetDestination.POSTGRES_DB_API,
                reasoning=f"Query involves real-time entity filtering, live counting, or temporal constraints ('{db_match['matched_pattern']}'). Best handled via PostgreSQL / REST API.",
                suggested_api_endpoint=db_match["endpoint"],
                extracted_parameters={"timeframe_or_filter": db_match["matched_pattern"]}
            )

        # 3. STATIC RAG KNOWLEDGE CASE
        if rag_match:
            return QueryRoutingDecision(
                query=query,
                destination=TargetDestination.RAG_VECTOR_STORE,
                reasoning=f"Query asks about platform guidelines, static policy, or FAQ documentation ('{rag_match['matched_pattern']}'). Best handled via RAG vector search.",
                suggested_rag_category=rag_match["category"]
            )

        # Default fallback: Treat as general knowledge inquiry via RAG
        return QueryRoutingDecision(
            query=query,
            destination=TargetDestination.RAG_VECTOR_STORE,
            reasoning="Defaulting to RAG Vector Store search for general platform knowledge lookup.",
            suggested_rag_category="general"
        )

    def _check_db_intent(self, text: str) -> Optional[Dict[str, str]]:
        for pattern, endpoint in self.db_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return {"matched_pattern": match.group(0), "endpoint": endpoint}
        return None

    def _check_rag_intent(self, text: str) -> Optional[Dict[str, str]]:
        for pattern, category in self.rag_patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return {"matched_pattern": match.group(0), "category": category}
        return None


# Verification block
if __name__ == "__main__":
    router = QueryRouter()
    
    test_queries = [
        "What is the cancellation policy?",
        "Find events happening tonight",
        "How many people registered for my event?",
        "Can I cancel my ticket for tonight's event?",
        "How to search for free tech events in city center?"
    ]

    print("--- TESTING QUERY INTENT ROUTER ---\n")
    for q in test_queries:
        decision = router.route_query(q)
        print(f"Query: '{q}'")
        print(f" -> Destination: {decision.destination.value}")
        print(f" -> Reasoning:   {decision.reasoning}")
        if decision.suggested_api_endpoint:
            print(f" -> API Route:   {decision.suggested_api_endpoint}")
        if decision.suggested_rag_category:
            print(f" -> RAG Category: {decision.suggested_rag_category}")
        print("-" * 60)
