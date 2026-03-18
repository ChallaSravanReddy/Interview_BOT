@echo off
echo Starting AI Interviewer Bot...

:: Check if backend venv exists
if not exist "backend\venv\Scripts\activate.bat" (
    echo Python virtual environment not found. Please wait for setup or investigate.
)

:: Start Backend in a new window
echo Starting FastAPI Backend...
start cmd /k "cd backend && call venv\Scripts\activate.bat && uvicorn main:app --reload --host 0.0.0.0 --port 8000"

:: Start Frontend in a new window
echo Starting React Frontend...
start cmd /k "cd frontend && npm run dev"

echo Both services are starting. Please wait a few seconds and check http://localhost:5173 
