import whisper
import warnings

warnings.filterwarnings("ignore")

model = None

def transcribe(file_path: str) -> str:
    global model
    if model is None:
        try:
            model = whisper.load_model("tiny")
        except Exception as e:
            return f"Error loading whisper: {str(e)}"
    
    try:
        result = model.transcribe(file_path)
        return result["text"].strip()
    except Exception as e:
        return ""
