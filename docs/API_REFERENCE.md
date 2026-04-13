# 🔌 API Reference

The backend runs on **http://localhost:8000**. Here are the main ways the website talks to it:

## 🔐 Authentication
- `POST /auth/signup`: Create a new user account.
- `POST /auth/login`: Log in to get an access token.

## 📊 Data & KPIs
- `GET /kpis`: Gets all the calculated numbers (Totals, Averages, Top Bank, etc.) for the dashboard.

## 🤖 AI Agent
- `POST /agent/ask`: Send a question to the AI chatbot.

---
**Interactive Docs:**
You can see and test all these endpoints yourself by visiting:
👉 **[http://localhost:8000/docs](http://localhost:8000/docs)** (Swagger UI)
