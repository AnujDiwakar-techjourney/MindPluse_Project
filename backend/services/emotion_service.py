from transformers import pipeline

emotion_classifier = pipeline(
    "text-classification",
    model="j-hartmann/emotion-english-distilroberta-base",
    top_k=1
)

def detect_emotion(text):

    result = emotion_classifier(text)

    emotion = result[0][0]["label"]
    score = result[0][0]["score"]

    return {
        "emotion": emotion,
        "confidence": round(score * 100, 2)
    }