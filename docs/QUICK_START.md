# ⚡ Quick Start Guide

This guide will help you get the RBI Loan Analytics Platform running in 5 minutes.

## 🛠️ Requirements
- **Python 3.9+**
- **Node.js 16+**
- **OpenAI API Key** (Add this to your `.env` file in the `backend` folder)

## 🏃 Running the App

### Step 1: Backend (The Brain)
Open a terminal and go to the `backend` folder:
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate # Mac/Linux
pip install -r requirements.txt
python run.py
```

### Step 2: Frontend (The Look)
Open a **new** terminal and go to the `frontend` folder:
```bash
cd frontend
npm install
npm run dev
```

### Step 3: Access
- Open **http://localhost:3000** in your browser.
- Log in or Sign up to see the dashboard!

---
**Need help?**
- If the backend won't start, check your `.env` file for the API key.
- If the frontend won't load, make sure the backend is already running on port 8000.
