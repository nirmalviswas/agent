from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.config import settings
from app.auth.routes import router as auth_router
from app.kpis.routes import router as kpis_router
from app.agent.routes import router as agent_router

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title="RBI Loan Analytics API",
    description="REST API for RBI loan data analysis with AI agent",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.FRONTEND_URL, 
        "http://localhost:3000", 
        "http://127.0.0.1:3000",
        "http://localhost:5173", # Vite default
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(kpis_router)
app.include_router(agent_router)

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "ok", "service": "RBI Loan Analytics API"}

@app.get("/")
def root():
    """Root endpoint"""
    return {
        "message": "RBI Loan Analytics API",
        "version": "1.0.0",
        "docs": "/docs"
    }
