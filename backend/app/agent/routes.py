from fastapi import APIRouter, HTTPException, status
from app.schemas import AgentRequest, AgentResponse
from app.agent.ai_agent import AIAgent
from datetime import datetime

router = APIRouter(prefix="/agent", tags=["AI Agent"])

# Initialize agent
agent = AIAgent()

@router.post("/ask", response_model=AgentResponse)
def ask_agent(request: AgentRequest):
    """Ask the AI agent a question about RBI loan data"""
    try:
        # Validate question
        if not request.question or len(request.question.strip()) < 5:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Question must be at least 5 characters long"
            )
        
        # Get agent response
        answer, context = agent.answer_question(request.question)
        
        return AgentResponse(
            question=request.question,
            answer=answer,
            data_context=context,
            timestamp=datetime.now()
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error processing question: {str(e)}"
        )
