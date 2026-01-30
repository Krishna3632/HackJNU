"""FastAPI application entry point."""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import router
from database import init_db
from dotenv import load_dotenv
import uvicorn

# Load environment variables
load_dotenv()


# Create FastAPI app
app = FastAPI(
    title="JNU AI Execution Agent",
    description="AI agent that converts university notices into actionable tasks",
    version="1.0.0"
)

# CORS middleware for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure properly for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(router, prefix="/api/v1")


@app.on_event("startup")
async def startup_event():
    """Initialize database on startup."""
    init_db()
    print("✓ JNU AI Agent started successfully")


@app.get("/")
def root():
    """Root endpoint."""
    return {
        "service": "JNU AI Execution Agent",
        "status": "running",
        "docs": "/docs"
    }


if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
