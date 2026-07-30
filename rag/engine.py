from __future__ import annotations
import math, re, uuid
from collections import Counter
from dataclasses import dataclass, asdict
from pathlib import Path

TOKEN = re.compile(r"[a-zA-Z][a-zA-Z0-9_-]{1,}")

@dataclass
class Chunk:
    id: str
    document_id: str
    text: str
    index: int

class LocalRAG:
    """Small local vector-like index using hashed token vectors.

    It keeps the demo runnable offline. Replace `embed` with an OpenAI or
    sentence-transformers embedding provider when deploying at scale.
    """
    def __init__(self): self.chunks: list[Chunk] = []
    def embed(self, text: str) -> Counter:
        tokens = TOKEN.findall(text.lower())
        return Counter(tokens)
    def chunk(self, text: str, size: int = 900, overlap: int = 140) -> list[str]:
        text = re.sub(r"\s+", " ", text).strip()
        if not text: return []
        return [text[i:i + size] for i in range(0, len(text), max(1, size - overlap))]
    def add(self, document_id: str, text: str) -> list[Chunk]:
        added = [Chunk(str(uuid.uuid4()), document_id, part, i) for i, part in enumerate(self.chunk(text))]
        self.chunks.extend(added)
        return added
    def search(self, question: str, document_id: str | None = None, limit: int = 4) -> list[dict]:
        q = self.embed(question)
        q_norm = math.sqrt(sum(v*v for v in q.values())) or 1
        scored = []
        for chunk in self.chunks:
            if document_id and chunk.document_id != document_id: continue
            v = self.embed(chunk.text)
            score = sum(q[k] * v[k] for k in q) / (q_norm * (math.sqrt(sum(x*x for x in v.values())) or 1))
            if score: scored.append((score, chunk))
        return [{"score": round(score, 3), **asdict(chunk)} for score, chunk in sorted(scored, reverse=True, key=lambda x:x[0])[:limit]]

def extract_text(path: Path) -> str:
    suffix = path.suffix.lower()
    if suffix == ".pdf":
        try:
            from pypdf import PdfReader
            return "\n".join(page.extract_text() or "" for page in PdfReader(str(path)).pages)
        except Exception: return ""
    if suffix in {".csv", ".json", ".txt", ".md", ".py", ".log"}:
        return path.read_text(encoding="utf-8", errors="ignore")
    return ""
