import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-flash-latest"
)

def generate_ai_advice(
    problem,
    category,
    emotion
):

    try:

        prompt = f"""
        A user submitted the following problem:

        Problem:
        {problem}

        Category:
        {category}

        Emotion:
        {emotion}

        Give practical advice in 5 short bullet points.
        Keep the response simple and actionable.
        """

        response = model.generate_content(
            prompt
        )

        return response.text

    except Exception as e:

        return f"Gemini Error: {str(e)}"