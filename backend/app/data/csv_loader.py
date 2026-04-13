import pandas as pd
import os
from typing import Optional
from app.config import settings

class CSVDataLoader:
    _instance: Optional['CSVDataLoader'] = None
    _df: Optional[pd.DataFrame] = None
    
    def __new__(cls):
        """Singleton pattern - ensure only one instance exists"""
        if cls._instance is None:
            cls._instance = super(CSVDataLoader, cls).__new__(cls)
        return cls._instance
    
    def load_data(self) -> pd.DataFrame:
        """Load CSV data once and cache it"""
        if self._df is None:
            csv_path = settings.CSV_DATA_PATH.replace('rbi_loans.csv', 'rbistateloans20002026SYNTHETIC.csv')
            
            # Handle relative paths - resolve relative to the backend directory
            if not os.path.isabs(csv_path):
                backend_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
                csv_path = os.path.join(backend_dir, csv_path)
            
            # Normalize the path
            csv_path = os.path.normpath(csv_path)
            
            if not os.path.exists(csv_path):
                raise FileNotFoundError(f"CSV file not found: {csv_path}")
            
            raw_df = pd.read_csv(csv_path)
            
            column_mapping = {
                'state': 'State',
                'financialyear': 'Year',
                'financial_year': 'Year',
                'amountborrowedcrore': 'Loan_Amount',
                'amount_borrowed_crore': 'Loan_Amount',
                'rbifacility': 'Loan_Type',
                'rbi_facility': 'Loan_Type',
                'interestratepercent': 'Interest_Rate',
                'interest_rate_percent': 'Interest_Rate',
                'interestpaidcrore': 'Interest_Paid',
                'interest_paid_crore': 'Interest_Paid',
                'principalrepaidcrore': 'Principal_Repaid',
                'principal_repaid_crore': 'Principal_Repaid',
                'outstandingbalancecrore': 'Outstanding_Balance',
                'outstanding_balance_crore': 'Outstanding_Balance',
                'startdate': 'Start_Date',
                'start_date': 'Start_Date',
                'enddate': 'End_Date',
                'end_date': 'End_Date',
                'source': 'Source',
                'dataflag': 'Data_Flag',
                'data_flag': 'Data_Flag',
            }
            
            # Rename columns ignoring errors if they don't exist
            self._df = raw_df.rename(columns=column_mapping)
            
            # Add Bank column (all data is from RBI)
            self._df['Bank'] = 'RBI'
            
            # Validate required columns
            required_columns = {'State', 'Year', 'Loan_Amount', 'Loan_Type', 'Bank'}
            if not required_columns.issubset(set(self._df.columns)):
                missing = required_columns - set(self._df.columns)
                raise ValueError(f"CSV is missing required columns after mapping: {missing}")
            
            # Data cleaning - remove whitespace and ensure Loan_Amount is float
            for col in ['State', 'Year', 'Loan_Type']:
                if col in self._df.columns:
                    self._df[col] = self._df[col].astype(str).str.strip()
            
            self._df['Loan_Amount'] = pd.to_numeric(self._df['Loan_Amount'], errors='coerce')
            
            # Drop rows with null Loan_Amount
            self._df = self._df.dropna(subset=['Loan_Amount'])
        
        return self._df
    
    def get_dataframe(self) -> pd.DataFrame:
        """Get loaded dataframe"""
        return self.load_data()
    
    def reload(self):
        """Reload data"""
        CSVDataLoader._df = None
        return self.load_data()
