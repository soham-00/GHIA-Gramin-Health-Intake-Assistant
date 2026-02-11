"""FastAPI Application Entry Point"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from contextlib import asynccontextmanager
import os

from app.config import get_settings
from app.db.database import init_db
from app.routes import intake, dashboard
from app.routes.feedback import router as feedback_router
from app.routes.media import router as media_router

try:
    from app.api.routes.intake import router as enhanced_intake_router
    ENHANCED_INTAKE_AVAILABLE = True
except ImportError:
    ENHANCED_INTAKE_AVAILABLE = False


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize resources on startup"""
    # Initialize database
    init_db()
    print("✅ Database initialized")

    # Initialize ASR (Pre-load model)
    from app.services.asr import get_asr_model
    try:
        get_asr_model()
        print("✅ ASR Model (Faster-Whisper) pre-loaded")
    except Exception as e:
        print(f"⚠️ ASR Pre-load warning: {e}")

    yield
    print("👋 Shutting down GHIA")


settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    description="AI-powered multi-agent health intake system for rural India",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(intake.router, prefix="/api/intake", tags=["Intake"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])
app.include_router(feedback_router)
app.include_router(media_router, prefix="/api/media", tags=["Media (Audio)"])

# Register ABDM Mock Router
from app.routes.abdm_proxy import router as abdm_router
app.include_router(abdm_router, prefix="/api/abdm", tags=["ABDM (Mock)"])

if ENHANCED_INTAKE_AVAILABLE:
    app.include_router(enhanced_intake_router, tags=["Enhanced Intake"])
    




# Mount static assets
if os.path.exists("frontend/dist/assets"):
    app.mount("/assets", StaticFiles(directory="frontend/dist/assets"), name="assets")

@app.get("/{full_path:path}")
async def serve_spa(full_path: str):
    # Skip API routes
    if full_path.startswith("api") or full_path.startswith("docs") or full_path.startswith("openapi.json"):
        raise HTTPException(status_code=404)
        
    # Check if specific file exists in dist
    file_path = os.path.join("frontend", "dist", full_path)
    if os.path.exists(file_path) and os.path.isfile(file_path):
        return FileResponse(file_path)
        
    # Fallback to index.html for SPA routing
    index_path = "frontend/dist/index.html"
    if os.path.exists(index_path):
        return FileResponse(index_path)
        
    return {
        "message": "Frontend not built. Please run 'npm run build' in frontend directory.",
        "status": "backend_only"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
