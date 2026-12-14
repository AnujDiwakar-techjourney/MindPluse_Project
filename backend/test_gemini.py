from services.gemini_service import (
    generate_ai_advice
)

result = generate_ai_advice(
    "I am scared I won't get a software job",
    "Career",
    "fear"
)

print(result)