from sqlalchemy import Column, Integer, String, Float, Text, ForeignKey
from database import Base
from pydantic import BaseModel
from typing import List, Optional

# --- SQLAlchemy Models (Database tables) ---

class InterviewSession(Base):
    __tablename__ = "sessions"
    id = Column(Integer, primary_key=True, index=True)
    role = Column(String, index=True)
    difficulty = Column(String)

class Question(Base):
    __tablename__ = "questions"
    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("sessions.id"))
    text = Column(Text)
    type = Column(String) # technical, hr, behavioral

class Answer(Base):
    __tablename__ = "answers"
    id = Column(Integer, primary_key=True, index=True)
    question_id = Column(Integer, ForeignKey("questions.id"))
    text = Column(Text)
    score = Column(Float)
    feedback_strengths = Column(Text) # Appended strings
    feedback_weaknesses = Column(Text) 
    ideal_answer = Column(Text)

# --- Pydantic Models (API Schemas) ---

class StartInterviewRequest(BaseModel):
    role: str
    difficulty: str

class StartInterviewResponse(BaseModel):
    session_id: int
    message: str

class GenerateQuestionRequest(BaseModel):
    session_id: int

class QuestionResponse(BaseModel):
    question_id: int
    text: str

class SubmitAnswerRequest(BaseModel):
    question_id: int
    answer_text: str

class AnswerEvaluationResponse(BaseModel):
    score: float
    strengths: List[str]
    weaknesses: List[str]
    ideal_answer: str
