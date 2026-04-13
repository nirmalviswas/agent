from app.data.csv_loader import CSVDataLoader
from typing import Dict, Any

class KPICalculator:
    def __init__(self):
        self.loader = CSVDataLoader()
        self.df = self.loader.get_dataframe()
    
    def calculate_total_loan_amount(self) -> float:
        """Calculate total loan amount disbursed"""
        return float(self.df['Loan_Amount'].sum())
    
    def calculate_states_count(self) -> int:
        """Calculate number of unique states"""
        return int(self.df['State'].nunique())
    
    def calculate_state_with_highest_loans(self) -> tuple:
        """Return state with highest total loans"""
        state_totals = self.df.groupby('State')['Loan_Amount'].sum()
        state_name = state_totals.idxmax()
        amount = float(state_totals.max())
        return state_name, amount
    
    def calculate_average_loan_per_state(self) -> float:
        """Calculate average loan amount per state"""
        state_totals = self.df.groupby('State')['Loan_Amount'].sum()
        return float(state_totals.mean())
    
    def get_years_covered(self) -> list:
        """Get unique years in dataset"""
        years = sorted(self.df['Year'].unique().tolist())
        return [str(y) for y in years]
    
    def get_total_records(self) -> int:
        """Get total number of records"""
        return len(self.df)

    def calculate_top_bank(self) -> str:
        """Return bank with the most loan amount"""
        return str(self.df.groupby('Bank')['Loan_Amount'].sum().idxmax())

    def calculate_most_common_loan_type(self) -> str:
        """Return most frequent loan type"""
        return str(self.df['Loan_Type'].mode()[0])

    def calculate_average_loan_amount(self) -> float:
        """Calculate average size of a single loan record"""
        return float(self.df['Loan_Amount'].mean())
    
    def get_all_kpis(self) -> Dict[str, Any]:
        """Get all calculated KPIs"""
        state_name, highest_amount = self.calculate_state_with_highest_loans()
        
        return {
            "total_loan_amount": self.calculate_total_loan_amount(),
            "states_count": self.calculate_states_count(),
            "state_with_highest_loans": state_name,
            "highest_loan_amount": highest_amount,
            "average_loan_per_state": self.calculate_average_loan_per_state(),
            "years_covered": self.get_years_covered(),
            "total_records": self.get_total_records(),
            "top_bank": self.calculate_top_bank(),
            "most_common_loan_type": self.calculate_most_common_loan_type(),
            "average_loan_amount": self.calculate_average_loan_amount()
        }

# Singleton instance
_kpi_calculator = None

def get_kpi_calculator():
    global _kpi_calculator
    if _kpi_calculator is None:
        _kpi_calculator = KPICalculator()
    return _kpi_calculator
