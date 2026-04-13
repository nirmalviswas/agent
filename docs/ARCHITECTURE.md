# 🏗️ How it Works (Architecture)

This project is split into two simple parts that talk to each other.

## 1. The Backend (Python + FastAPI)
- **Role:** Handles data, users, and AI.
- **Data:** It reads RBI loan data from `sample_data/rbi_loans.csv`.
- **Database:** It uses **SQLite** (`rbi_loans.db`) to remember user accounts.
- **AI Agent:** It sends data summaries to OpenAI so the chatbot can answer your questions accurately.

## 2. The Frontend (React + Vite)
- **Role:** What the user sees and interacts with.
- **Dashboard:** Fetches numbers from the backend and shows them in colorful cards.
- **Chat Interface:** Lets you talk to the AI agent.

## 🔄 Data Flow
1. User asks a question on the website.
2. The website sends the question to the Python backend.
3. The backend calculates relevant numbers and asks the AI for a response.
4. The AI response is sent back to the website for the user to read.
