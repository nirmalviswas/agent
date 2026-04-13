from app.data.csv_loader import CSVDataLoader
from app.config import settings
import pandas as pd
from typing import Tuple

# ─── Knowledge Base ──────────────────────────────────────────────────────────
KNOWLEDGE_BASE = {
    "frbm": "The Fiscal Responsibility and Budget Management (FRBM) Act, 2003, is an Indian law that aims to ensure fiscal discipline and keep the government's fiscal deficit under control. Its full form is the Fiscal Responsibility and Budget Management Act. The primary purpose is to reduce the fiscal deficit and eliminate the revenue deficit over time.",
    "fiscal deficit": "A fiscal deficit is the difference between the government's total expenditure and its total non-debt receipts (revenue and recovery of loans). It represents the total borrowing requirement of the government.",
    "revenue deficit": "A revenue deficit occurs when the government's revenue expenditure exceeds its revenue receipts. It means the government is borrowing to finance day-to-day operations.",
    "primary deficit": "Primary deficit is defined as the fiscal deficit minus the interest payments on previous borrowings.",
    "gsdp": "Gross State Domestic Product (GSDP) is the total value of all finished goods and services produced within a state's borders in a specific time period. It is the state-level equivalent of GDP.",
    "debt-to-gsdp ratio": "The debt-to-GSDP ratio measures a state's total public debt as a percentage of its Gross State Domestic Product. It indicates the state's ability to pay back its debt; a lower ratio is generally healthier.",
    "sdl": "State Development Loans (SDLs) are dated securities issued by state governments to meet their budgetary requirements. They are issued through auctions conducted by the Reserve Bank of India (RBI).",
    "rbi role": "The Reserve Bank of India (RBI) manages the public debt of state governments according to the RBI Act, 1934. It conducts auctions for SDLs and provides short-term credit facilities like WMA, SDF, and Overdraft to manage temporary cash flow mismatches.",
    "wma": "Ways and Means Advances (WMA) are temporary loan facilities provided by the RBI to the government to meet temporary mismatches in receipts and payments.",
    "sdf": "The Special Drawing Facility (SDF) is a facility provided by the RBI to state governments against the collateral of Government of India securities (like Treasury Bills). It usually carries a lower interest rate than WMA.",
    "overdraft": "An Overdraft is a facility where a state can withdraw more than its WMA limit. It usually carries a higher interest rate and is intended for very short-term emergencies.",
}

# ─── Questions Aria should handle specifically ──────────────────────────────
TRAINING_QUESTIONS = {
    "who are you": "I am Aria, your AI assistant for Indian state debt and RBI loan analytics. I am grounded in fiscal data from 2000 to 2026.",
    "how can you help": "I can help you analyze borrowing trends across Indian states, calculate KPIs like total interest paid, outstanding balances, and compare facilities like WMA, SDF, and Overdraft. Just ask me about a specific state or year!",
    "what data do you have": "I have state-wise loan data from 2000 to 2026, including loan amounts, interest rates, repayments, and outstanding balances for various RBI facilities.",
    "which years are covered": "The dataset covers the period from 2000 to 2026.",
    "which states are covered": "I have data for all major Indian states including Uttar Pradesh, Maharashtra, Tamil Nadu, Karnataka, Gujarat, and others.",
    "what are the facilities": "The borrowing facilities covered are Ways and Means Advances (WMA), Special Drawing Facility (SDF), and Overdraft.",
    "what is frbm": KNOWLEDGE_BASE["frbm"],
    "full form of frbm": "The full form of FRBM is the Fiscal Responsibility and Budget Management Act.",
    "purpose of frbm": KNOWLEDGE_BASE["frbm"],
    "what is fiscal deficit": KNOWLEDGE_BASE["fiscal deficit"],
    "what is revenue deficit": KNOWLEDGE_BASE["revenue deficit"],
    "what is primary deficit": KNOWLEDGE_BASE["primary deficit"],
    "what is gsdp": KNOWLEDGE_BASE["gsdp"],
    "debt to gsdp ratio": KNOWLEDGE_BASE["debt-to-gsdp ratio"],
    "state development loans": KNOWLEDGE_BASE["sdl"],
    "who issues sdls": "SDLs are issued by state governments in India through auctions conducted by the Reserve Bank of India (RBI).",
    "rbi role in borrowing": KNOWLEDGE_BASE["rbi role"],
    "frbm limit": "The FRBM Act historically recommended a fiscal deficit limit of 3% of GDP/GSDP for both central and state governments to ensure long-term fiscal sustainability.",
}

class AIAgent:
    def __init__(self):
        self.loader = CSVDataLoader()
        self.df = self.loader.get_dataframe()

    def _is_training_question(self, question: str) -> bool:
        q = question.lower()
        return any(key in q for key in TRAINING_QUESTIONS.keys())

    def _get_training_answer(self, question: str) -> str:
        q = question.lower()
        for key, value in TRAINING_QUESTIONS.items():
            if key in q:
                return value
        return "I am a financial data assistant. How can I help you today?"

    def _prepare_data_context(self, question: str = "") -> str:
        """Prepare CSV data as context for the AI"""
        pd.set_option('display.float_format', lambda x: '%.4f' % x)

        relevant_data = ""
        if question:
            q_lower = question.lower()

            states = self.df['State'].unique()
            mentioned_states = [s for s in states if s.lower() in q_lower]

            years = self.df['Year'].unique()
            mentioned_years = [y for y in years if str(y) in q_lower or (isinstance(y, str) and str(y)[:4] in q_lower)]

            loan_types = self.df['Loan_Type'].unique()
            mentioned_types = [t for t in loan_types if str(t).lower() in q_lower]

            filtered_df = self.df
            applied_filters = False

            if mentioned_states:
                filtered_df = filtered_df[filtered_df['State'].isin(mentioned_states)]
                applied_filters = True
            if mentioned_years:
                filtered_df = filtered_df[filtered_df['Year'].isin(mentioned_years)]
                applied_filters = True
            if mentioned_types:
                filtered_df = filtered_df[filtered_df['Loan_Type'].isin(mentioned_types)]
                applied_filters = True

            if applied_filters and not filtered_df.empty:
                relevant_data = f"\nRELEVANT DATA (Filtered):\n{filtered_df.to_string(index=False)}\n"

        context = f"""
RBI STATE LOAN DATASET (2000-2026):
===================================
{relevant_data if relevant_data else "No specific filters applied. Searching across entire dataset."}

LOAN COLUMNS: State, Year, Loan_Type (WMA/SDF/Overdraft), Loan_Amount (₹ Cr), Interest_Rate (%), Interest_Paid (₹ Cr), Principal_Repaid (₹ Cr), Outstanding_Balance (₹ Cr).
"""
        return context

    def _local_answer(self, question: str) -> str:
        """Local handler for basic queries if AI is offline"""
        if self._is_training_question(question):
            return self._get_training_answer(question)
        
        q = question.lower()
        
        # 1. Identify States and Years mentioned
        states = self.df['State'].unique()
        mentioned_states = [s for s in states if s.lower() in q]
        
        years = self.df['Year'].unique()
        # Look for years in format 20XX or 20XX-XX
        mentioned_years = [y for y in years if str(y) in q or str(y)[:4] in q]

        # 2. Specific Query: Highest/Maximum Borrowing
        if "highest" in q or "maximum" in q or "most" in q:
            target_df = self.df
            if mentioned_states:
                target_df = target_df[target_df['State'] == mentioned_states[0]]
            
            if not target_df.empty:
                # Group by year to find total borrowing per year if multiple records per year
                yearly_borrowing = target_df.groupby('Year')['Loan_Amount'].sum()
                highest_year = yearly_borrowing.idxmax()
                highest_amount = yearly_borrowing.max()
                state_prefix = f"for {mentioned_states[0]} " if mentioned_states else ""
                
                return (f"📊 **Highest Borrowing Result** {state_prefix}\n\n"
                        f"The highest borrowing occurred in **FY {highest_year}**.\n"
                        f"- **Total Amount**: ₹{highest_amount:,.2f} crore\n"
                        f"- **State**: {mentioned_states[0] if mentioned_states else 'Across all states'}")

        # 3. Direct Pattern: Lowest Interest Rate
        if "lowest interest" in q or "cheapest loan" in q:
            target_df = self.df
            if mentioned_states:
                target_df = target_df[target_df['State'] == mentioned_states[0]]
            
            if not target_df.empty:
                row = target_df.sort_values('Interest_Rate').iloc[0]
                return (f"📉 **Lowest Interest Rate Record**\n\n"
                        f"- **State**: {row['State']}\n"
                        f"- **Year**: {row['Year']}\n"
                        f"- **Facility**: {row['Loan_Type']}\n"
                        f"- **Rate**: {row['Interest_Rate']}%")

        # 4. Specific Year Query
        if mentioned_years and mentioned_states:
            state = mentioned_states[0]
            year = mentioned_years[0]
            year_data = self.df[(self.df['State'] == state) & (self.df['Year'].astype(str).str.contains(str(year)[:4]))]
            
            if not year_data.empty:
                total_year = year_data['Loan_Amount'].sum()
                avg_rate_year = year_data['Interest_Rate'].mean()
                facilities = year_data['Loan_Type'].unique()
                
                return (f"🗓️ ** {state} Insights for FY {year} **\n"
                        f"- **Total Borrowed**: ₹{total_year:,.2f} crore\n"
                        f"- **Avg interest Rate**: {avg_rate_year:.2f}%\n"
                        f"- **Facilities Used**: {', '.join(facilities)}\n"
                        f"- **Loan Entries**: {len(year_data)} records found for this period.")

        # 5. Generic State details pattern (if no year/highest mentioned)
        if mentioned_states:
            state = mentioned_states[0]
            state_df = self.df[self.df['State'] == state]
            total_borrowed = state_df['Loan_Amount'].sum()
            avg_rate = state_df['Interest_Rate'].mean()
            facilities = state_df['Loan_Type'].unique()
            years_covered = f"{state_df['Year'].min()} to {state_df['Year'].max()}"
            
            return (f"### State Insights: {state}\n"
                    f"- **Total Borrowed**: ₹{total_borrowed:,.2f} crore\n"
                    f"- **Avg Interest Rate**: {avg_rate:.2f}%\n"
                    f"- **Facilities Used**: {', '.join(facilities)}\n"
                    f"- **Data Period**: {years_covered}\n\n"
                    f"Ask me about a **specific year** (e.g., 'What about 2022?') or search for the **'highest loan'** for more details!")

        # 6. General summary
        total = self.df['Loan_Amount'].sum()
        count = len(self.df)
        return (f"The dataset contains {count} loan records across multiple states.\n"
                f"**Total cumulative borrowing**: ₹{total:,.2f} crore.\n"
                f"How can I help you with specific state or year-wise analytics?")

    def _get_openai_response(self, question: str, context: str) -> str:
        """Get response from AI service"""
        try:
            client = None
            deployment_name = None
            
            if settings.USE_AZURE_OPENAI:
                from openai import AzureOpenAI
                client = AzureOpenAI(
                    api_key=settings.AZURE_OPENAI_API_KEY,
                    api_version="2024-02-15-preview",
                    azure_endpoint=settings.AZURE_OPENAI_ENDPOINT
                )
                deployment_name = settings.AZURE_OPENAI_DEPLOYMENT
            elif settings.OPENAI_API_KEY:
                from openai import OpenAI
                client = OpenAI(api_key=settings.OPENAI_API_KEY)
                deployment_name = settings.OPENAI_MODEL

            if not client:
                return self._local_answer(question)

            messages = [
                {"role": "system", "content": self._get_system_prompt()},
                {"role": "user", "content": f"Context:\n{context}\n\nQuestion: {question}"}
            ]

            response = client.chat.completions.create(
                model=deployment_name,
                messages=messages,
                temperature=0.3
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"Error: {str(e)}. Attempting local fallback: " + self._local_answer(question)

    def _get_system_prompt(self) -> str:
        return """You are a Data-Grounded Analytics Assistant for the RBI FRBM Based State Debt Analytics platform.

STRICT INSTRUCTIONS:
1. Ground every numerical answer in the provided dataset.
2. If the data is missing, respond: "The requested information is outside the scope of the current dataset."
3. RESPOND IN STRUCTURED CARDS. For a given state and year, list ALL borrowing facilities (WMA, SDF, Overdraft) found in the data.
4. IDENTITY: If asked who you are, state: "I am a chatbot. I will answer regarding state debt details and RBI loan analytics."
5. UNITS: Use ₹ symbol and 'crore' for amounts.
6. EXTRACTION: Provide exact values as they appear in the dataset. Do not aggregate unless specifically asked.

RESPONSE FORMAT (Example):
"FY 2015–16: Karnataka
Facilities:
- WMA: ₹18,240 crore (Interest: 7.5%)
- SDF: ₹5,100 crore (Interest: 7.0%)
- Overdraft: ₹2,100 crore (Interest: 8.0%)
Total Borrowing: ₹25,440 crore"
"""

    def answer_question(self, question: str) -> Tuple[str, str]:
        if self._is_training_question(question):
            return self._get_training_answer(question), "Training Response"
        
        context = self._prepare_data_context(question)
        answer = self._get_openai_response(question, context)
        return answer, context[:2000]
