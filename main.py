
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.routes.analysis import router as analysis_router


# Project directories
BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
INDEX_FILE = FRONTEND_DIR / "index.html"


# Initialize FastAPI application
app = FastAPI(
    title="LinguaLab",
    description=(
        "An NLP toolkit for text preprocessing, grammar analysis, "
        "corpus exploration, semantic similarity and language detection."
    ),
    version="1.0.0"
)


# Enable frontend-backend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register NLP API routes
app.include_router(analysis_router)


# Homepage
@app.get("/")
def home():
    return FileResponse(INDEX_FILE)


# Dashboard route
@app.get("/dashboard")
def dashboard():
    return FileResponse(INDEX_FILE)


# Health check
@app.get("/health")
def health():
    return {
        "project": "LinguaLab",
        "status": "healthy",
        "version": "1.0.0"
    }


# Serve frontend CSS and JavaScript files
app.mount(
    "/static",
    StaticFiles(directory=FRONTEND_DIR),
    name="static"
)
