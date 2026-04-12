from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import auth, students
from app.core.config import settings


app = FastAPI(
    title="Personalized Learning Equity Analyzer API",
    version="1.0.0",
    description="AI-powered personalized learning recommendations with equity analysis.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url, "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(students.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}
