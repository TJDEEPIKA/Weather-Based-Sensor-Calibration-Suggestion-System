# VIGIL PIDS — Setup & Execution Guide

## Prerequisites
- Python 3.11+
- Node.js 18+ & npm

## 1. Backend Setup
```bash
cd backend
python -m venv venv
# Windows:
.\venv\Scripts\activate
# Linux/Mac:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your web browser.

## 3. Run Automated Backend Tests
```bash
cd backend
pytest
```
