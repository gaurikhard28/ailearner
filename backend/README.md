# Backend API

Run from this directory:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:PYTHONPATH=".."
uvicorn app.main:app --reload --port 8000
```

Interactive API docs: `http://localhost:8000/docs`.
