import os
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY", "dummy-key"))

def generate_question(role: str, difficulty: str) -> str:
    # Dummy fallback if no key
    if client.api_key == "dummy-key" or not client.api_key:
        return f"Please tell me about your experience as a {difficulty} {role}."

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": f"You are an expert interviewer for a {role} position. Generate a {difficulty} level interview question."},
                {"role": "user", "content": "Ask me a single question without any introduction. It should be a single clear concise question."}
            ]
        )
        return response.choices[0].message.content.strip()
    except Exception as e:
        return f"Tell me about a time you solved a complex problem as a {role}."

def evaluate_answer(role: str, question: str, answer: str) -> dict:
    if client.api_key == "dummy-key" or not client.api_key:
        return {
            "score": 7.5,
            "strengths": ["Clear communication"],
            "weaknesses": ["Could be more detailed"],
            "ideal_answer": "A perfect answer would cover XYZ and structure the response using the STAR method."
        }

    try:
        prompt = f"""
        Role: {role}
        Question: {question}
        User Answer: {answer}

        Evaluate the answer strictly and output a JSON format with exactly these fields:
        - score: float (0 to 10)
        - strengths: array of strings
        - weaknesses: array of strings
        - ideal_answer: string
        """
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            response_format={ "type": "json_object" },
            messages=[
                {"role": "system", "content": "You are a strict technical interviewer evaluator. You output valid JSON only."},
                {"role": "user", "content": prompt}
            ]
        )
        import json
        return json.loads(response.choices[0].message.content)
    except Exception as e:
        return {
            "score": 5.0,
            "strengths": ["Attempted to answer"],
            "weaknesses": ["Error evaluating with AI"],
            "ideal_answer": "Error calling OpenAI API. Please check your key."
        }
