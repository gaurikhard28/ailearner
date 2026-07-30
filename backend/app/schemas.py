from pydantic import BaseModel, Field
from typing import Literal

class AskRequest(BaseModel):
    question: str = Field(min_length=2, max_length=1500)
    document_id: str | None = None

class FeedbackRequest(BaseModel):
    alert_id: str
    verdict: Literal["useful", "not_useful", "resolved"]
    note: str = ""

class TrainingRequest(BaseModel):
    sensitivity: float = Field(default=0.72, ge=0.1, le=0.99)
    source: str = "synthetic-production-stream"
