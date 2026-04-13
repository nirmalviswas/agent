# RBI Loan Analytics Platform

**What is this?**
This is a web application that helps you analyze loan data from the Reserve Bank of India (RBI). Think of it as a smart dashboard where you can view loan statistics and ask an AI questions in plain English (like "Which state took the most agricultural loans?").

**How does it work?**
The platform has two main parts:
- **Frontend (What you see):** A user-friendly web interface built with React.
- **Backend (The brain):** A Python server that does the heavy lifting. It reads the RBI loan data from a file and uses AI (OpenAI) to accurately answer your questions based only on that data.

**Key Features:**
1. **Secure Access:** Only registered users can log in and view the data.
2. **Dashboard Overview:** See quick summaries like total loans disbursed, states covered, and averages at a glance.
3. **AI Chat Assistant:** An intelligent chatbot that reads the loan data and answers your specific questions without hallucinating data.

**How it all connects (The simple version):**
1. **The Data:** We start with an Excel-like file (`rbi_loans.csv`) full of real loan numbers.
2. **The Backend:** Our Python "brain" reads that file. It also keeps track of your user account so your data is safe.
3. **The AI Agent:** When you ask a question, the Backend takes the relevant numbers from the file and sends them to the AI to write a clear, simple answer for you.
4. **The Frontend:** This is the website. It shows you the big numbers in cards and lets you chat with the AI.

---

## How to run it on your computer

You will need to run the Backend and the Frontend separately. Open two terminal windows.
*(Requirement: Make sure you have Python and Node.js installed, and your `OPENAI_API_KEY` is added to the `.env` file in the backend folder.)*

### Terminal 1: Start the Backend (Python)
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # (On Mac/Linux use: source venv/bin/activate)
pip install -r requirements.txt
python run.py
```

### Terminal 2: Start the Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

Once both are running, open your web browser and go to **http://localhost:3000** to use the application!

---
