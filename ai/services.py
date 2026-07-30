from __future__ import annotations
from datetime import datetime
from statistics import mean, pstdev

def synthetic_metrics():
    return {"active_signals": 1284, "open_alerts": 7, "model_confidence": 96.8, "latency_ms": 142, "system_health": 92.4}

def anomaly_score(values: list[float]) -> dict:
    if len(values) < 4: return {"score": 0.0, "label": "insufficient-data"}
    baseline, latest = values[:-1], values[-1]
    deviation = abs(latest - mean(baseline)) / max(pstdev(baseline), 0.001)
    return {"score": round(min(deviation / 4, 1), 3), "label": "critical" if deviation > 3 else "warning" if deviation > 2 else "normal"}

def recommendations(context: str = "") -> list[dict]:
    return [
      {"priority":"high", "title":"Validate source drift", "action":"Compare the latest source schema and sensor ranges with the previous accepted baseline.", "why":"A moderate distribution shift is visible in the incoming data."},
      {"priority":"medium", "title":"Tune alert routing", "action":"Group related events for 10 minutes before notifying operators.", "why":"This reduces duplicate alerts without hiding critical incidents."},
      {"priority":"low", "title":"Schedule feedback review", "action":"Review resolved alerts weekly and label false positives.", "why":"Feedback improves threshold tuning and future training."},
    ]

def grounded_answer(question: str, contexts: list[dict]) -> str:
    if not contexts:
        return "I could not find relevant evidence in the uploaded documents yet. Upload a file or ask about live demo telemetry."
    evidence = " ".join(c["text"][:300] for c in contexts[:2])
    return f"Based on the indexed material, the most relevant evidence is: {evidence}  For '{question}', I recommend validating the affected source, comparing it to its baseline, and recording the outcome as operator feedback."

def report_text(documents: list[dict]) -> str:
    m = synthetic_metrics()
    return f"""# AI Operations Intelligence Report
Generated: {datetime.now().isoformat(timespec='minutes')}

## Executive summary
System health is {m['system_health']}%. The platform processed {m['active_signals']} signals with {m['open_alerts']} open alerts. Current model confidence is {m['model_confidence']}%.

## Data readiness
Indexed documents: {len(documents)}. Verify source lineage and refresh stale data before a production decision.

## Recommended actions
1. Investigate high-impact anomalies first.
2. Validate data/schema drift before changing model thresholds.
3. Capture operator feedback for continuous improvement.
"""
