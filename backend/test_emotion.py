from services.emotion_service import detect_emotion

result = detect_emotion(
    "I am very stressed and worried about my future"
)

print(result)
