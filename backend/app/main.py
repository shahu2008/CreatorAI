from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


from app.api.auth import router as auth_router
from app.api.ai import router as ai_router
from app.api.history import router as history_router
app = FastAPI(
    title="CreatorAI API",
    version="1.0.0",
    description="Backend API for CreatorAI",
)
app.include_router(auth_router)
app.include_router(ai_router)
app.include_router(history_router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "CreatorAI API is running 🚀",
        "status": "success",
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
    }