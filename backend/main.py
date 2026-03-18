from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import interview

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Interviewer Bot API")

# Update CORS to allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(interview.router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Welcome to AI Interviewer Bot API"}
