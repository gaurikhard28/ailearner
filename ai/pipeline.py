"""Offline AI pipeline: parse -> chunk -> embed -> persistent vector index -> structured response."""
from collections import Counter
from pathlib import Path
import json, re

TOKENS=re.compile(r"[A-Za-z][A-Za-z0-9_-]+")
class VectorStore:
 def __init__(self,path): self.path=Path(path); self.path.parent.mkdir(parents=True,exist_ok=True); self.rows=json.loads(self.path.read_text()) if self.path.exists() else []
 def add(self,doc_id,chunks): self.rows += [{"doc_id":doc_id,"chunk":i,"text":c,"vector":dict(Counter(TOKENS.findall(c.lower())))} for i,c in enumerate(chunks)]; self.path.write_text(json.dumps(self.rows))
 def search(self,q,k=4):
  terms=Counter(TOKENS.findall(q.lower())); scored=[]
  for row in self.rows:
   score=sum(terms[t]*row["vector"].get(t,0) for t in terms)
   if score: scored.append((score,row))
  return [r for _,r in sorted(scored,key=lambda x:x[0],reverse=True)[:k]]
def chunks(text,size=800,overlap=120): return [text[i:i+size] for i in range(0,len(text),size-overlap)]
def structured_answer(question,sources):
 evidence=[{"document_id":x["doc_id"],"chunk":x["chunk"],"excerpt":x["text"][:220]} for x in sources]
 answer="No relevant evidence was found. Upload a document or ask a more specific question." if not sources else "Based on your uploaded data: "+" ".join(x["text"][:260] for x in sources[:2])
 return {"answer":answer,"confidence":round(min(.95,.35+len(sources)*.15),2),"citations":evidence,"actions":["Validate the source data", "Record operator feedback for model improvement"]}
