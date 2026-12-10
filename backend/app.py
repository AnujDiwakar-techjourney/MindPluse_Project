from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from database import problems_collection
from services.emotion_service import detect_emotion

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Problem(BaseModel):
    text: str


def classify_problem(text):
    text = text.lower()

    if any(word in text for word in ["job", "career", "placement", "interview"]):
        return "Career"

    elif any(word in text for word in ["exam", "college", "study", "education"]):
        return "Education"

    elif any(word in text for word in ["girlfriend", "boyfriend", "love", "relationship"]):
        return "Relationship"

    elif any(word in text for word in ["money", "salary", "loan", "finance"]):
        return "Finance"

    elif any(word in text for word in ["stress", "depressed", "anxiety", "lonely"]):
        return "Mental Health"

    return "General"


@app.get("/")
def home():
    return {"message": "MindPulse Running"}


@app.post("/analyze")
def analyze(problem: Problem):

    category = classify_problem(problem.text)

    emotion_result = detect_emotion(problem.text)

    data = {
        "problem": problem.text,
        "category": category,
        "emotion": emotion_result["emotion"],
        "confidence": emotion_result["confidence"]
    }

    result = problems_collection.insert_one(data)

    return {
        "id": str(result.inserted_id),
        "problem": problem.text,
        "category": category,
        "emotion": emotion_result["emotion"],
        "confidence": emotion_result["confidence"]
    }
