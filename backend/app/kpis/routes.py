from fastapi import APIRouter, Depends, HTTPException, status
from app.schemas import KPIResponse
from app.kpis.calculator import get_kpi_calculator

router = APIRouter(prefix="/kpis", tags=["KPIs"])

@router.get("", response_model=KPIResponse)
def get_kpis():
    """Get all KPI metrics from RBI loan data"""
    try:
        calculator = get_kpi_calculator()
        kpis = calculator.get_all_kpis()
        return KPIResponse(**kpis)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error calculating KPIs: {str(e)}"
        )

@router.get("/overview")
def get_overview():
    """Get KPIs and raw records for the UI overview"""
    try:
        calculator = get_kpi_calculator()
        kpis = calculator.get_all_kpis()
        
        # Original CSV column names for the frontend explorer
        raw_df = calculator.df.copy()
        # Ensure we return data formatted for the frontend
        # (state, financialyear, rbifacility, amountborrowedcrore, interestratepercent)
        column_map = {
            'State': 'state',
            'Year': 'financialyear',
            'Loan_Type': 'rbifacility',
            'Loan_Amount': 'amountborrowedcrore',
            'Interest_Rate': 'interestratepercent'
        }
        raw_rows = raw_df.rename(columns=column_map).to_dict(orient='records')
        
        return {
            "kpis": kpis,
            "raw_sample": raw_rows # Return all records for the explorer
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error fetching overview: {str(e)}"
        )
