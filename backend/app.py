import token

from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from database import problems_collection

from services.emotion_service import detect_emotion
from services.embedding_service import create_embedding
from services.vector_db import (
    add_problem,
    find_similar_problem
)

from services.advice_service import generate_advice

from services.gemini_service import (
    generate_ai_advice
)
from database import (
    problems_collection,
    users_collection
)

from auth import (
    hash_password,
    verify_password,
    create_access_token
)



app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class UserRegister(
    BaseModel
):
    username: str
    email: str
    password: str


class UserLogin(
    BaseModel
):
    email: str
    password: str

class Problem(BaseModel):
    text: str


def classify_problem(text):

    text = text.lower()

    if any(word in text for word in [
        "job",
        "career",
        "placement",
        "interview"
    ]):
        return "Career"

    elif any(word in text for word in [
        "exam",
        "college",
        "study",
        "education"
    ]):
        return "Education"

    elif any(word in text for word in [
        "girlfriend",
        "boyfriend",
        "love",
        "relationship"
    ]):
        return "Relationship"

    elif any(word in text for word in [
        "money",
        "salary",
        "loan",
        "finance"
    ]):
        return "Finance"

    elif any(word in text for word in [
        "stress",
        "depressed",
        "anxiety",
        "lonely"
    ]):
        return "Mental Health"

    return "General"


@app.get("/")
def home():

    return {
        "message": "MindPulse Running"
    }

@app.post("/register")
def register(
    user: UserRegister
):

    existing_user = (
        users_collection.find_one(
            {
                "email":
                user.email
            }
        )
    )

    if existing_user:

        return {
            "message":
            "Email already exists"
        }

    users_collection.insert_one({

        "username":
        user.username,

        "email":
        user.email,

        "password":
        hash_password(
            user.password
        ),

        "role":
        "user"

    })

    return {
        "message":
        "Registration successful"
    }
    
@app.post("/login")
def login(
    user: UserLogin
):

    db_user = (
        users_collection.find_one(
            {
                "email":
                user.email
            }
        )
    )

    if not db_user:

        return {
            "message":
            "User not found"
        }

    password_correct = (
        verify_password(
            user.password,
            db_user["password"]
        )
    )

    if not password_correct:

        return {
            "message":
            "Invalid password"
        }

    token = create_access_token({

        "sub":
        db_user["email"]

    })

    return {

          "message": "Login successful",
        "username": db_user["username"],
        "access_token": token,
        "token_type": "bearer"

    }

@app.post("/analyze")
def analyze(problem: Problem):

    clean_text = problem.text.strip()

    category = classify_problem(
        clean_text
    )

    emotion_result = detect_emotion(
        clean_text
    )

    ai_advice = generate_ai_advice(
        clean_text,
        category,
        emotion_result["emotion"]
    )

    data = {
        "problem": clean_text,
        "category": category,
        "emotion": emotion_result["emotion"],
        "confidence": emotion_result["confidence"]
    }

    result = problems_collection.insert_one(
        data
    )

    inserted_id = str(
        result.inserted_id
    )

    embedding = create_embedding(
        clean_text
    )

    add_problem(
        inserted_id,
        clean_text,
        embedding
    )

    similar_results = find_similar_problem(
        clean_text
    )

    similar_problems = [
    problem
    for problem in set(
        similar_results["documents"][0]
    )
    if problem and len(problem.strip()) > 10
]

    advice = generate_advice(
        category,
        emotion_result["emotion"]
    )

    return {
        "id": inserted_id,
        "problem": clean_text,
        "category": category,
        "emotion": emotion_result["emotion"],
        "confidence": emotion_result["confidence"],
        "similar_problems": similar_problems,
        "advice": advice,
        "ai_advice": ai_advice
    }


@app.get("/history")
def history():

    problems = []

    for item in problems_collection.find():

        problems.append({
            "id": str(item["_id"]),
            "problem": item["problem"],
            "category": item["category"],
            "emotion": item.get(
                "emotion",
                "Not Available"
            ),
            "confidence": item.get(
                "confidence",
                0
            )
        })

    return problems


@app.get("/dashboard")
def dashboard():

    total_problems = problems_collection.count_documents({})

    career_count = problems_collection.count_documents({
        "category": "Career"
    })

    education_count = problems_collection.count_documents({
        "category": "Education"
    })

    mental_health_count = problems_collection.count_documents({
        "category": "Mental Health"
    })

    relationship_count = problems_collection.count_documents({
        "category": "Relationship"
    })

    fear_count = problems_collection.count_documents({
        "emotion": "fear"
    })

    sadness_count = problems_collection.count_documents({
        "emotion": "sadness"
    })

    anger_count = problems_collection.count_documents({
        "emotion": "anger"
    })

    joy_count = problems_collection.count_documents({
        "emotion": "joy"
    })

    return {
        "total_problems": total_problems,
        "career": career_count,
        "education": education_count,
        "mental_health": mental_health_count,
        "relationship": relationship_count,
        "fear": fear_count,
        "sadness": sadness_count,
        "anger": anger_count,
        "joy": joy_count
    }