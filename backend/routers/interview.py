from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session
from database import get_db
import models
from services import ai_service, evaluation_service, audio_service

router = APIRouter()

@router.post("/start", response_model=models.StartInterviewResponse)
def start_interview(request: models.StartInterviewRequest, db: Session = Depends(get_db)):
    session = models.InterviewSession(role=request.role, difficulty=request.difficulty)
    db.add(session)
    db.commit()
    db.refresh(session)
    return {"session_id": session.id, "message": "Interview session started"}

@router.post("/question", response_model=models.QuestionResponse)
def generate_question_endpoint(request: models.GenerateQuestionRequest, db: Session = Depends(get_db)):
    session = db.query(models.InterviewSession).filter(models.InterviewSession.id == request.session_id).first()
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    question_text = ai_service.generate_question(session.role, session.difficulty)
    
    question = models.Question(session_id=session.id, text=question_text, type="technical")
    db.add(question)
    db.commit()
    db.refresh(question)

    return {"question_id": question.id, "text": question.text}

@router.post("/answer", response_model=models.AnswerEvaluationResponse)
def submit_answer_endpoint(request: models.SubmitAnswerRequest, db: Session = Depends(get_db)):
    question = db.query(models.Question).filter(models.Question.id == request.question_id).first()
    if not question:
        raise HTTPException(status_code=404, detail="Question not found")
        
    session = db.query(models.InterviewSession).filter(models.InterviewSession.id == question.session_id).first()
    
    evaluation = ai_service.evaluate_answer(session.role, question.text, request.answer_text)
    
    # Store answer in DB
    answer = models.Answer(
        question_id=question.id,
        text=request.answer_text,
        score=evaluation["score"],
        feedback_strengths="|".join(evaluation["strengths"]),
        feedback_weaknesses="|".join(evaluation["weaknesses"]),
        ideal_answer=evaluation["ideal_answer"]
    )
    db.add(answer)
    db.commit()

    return evaluation

@router.post("/transcribe")
async def transcribe_audio(file: UploadFile = File(...)):
    temp_path = f"temp_{file.filename}"
    with open(temp_path, "wb") as buffer:
        buffer.write(await file.read())
    
    text = audio_service.transcribe(temp_path)
    
    import os
    if os.path.exists(temp_path):
        os.remove(temp_path)
        
    return {"text": text}
