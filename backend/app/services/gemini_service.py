import google.generativeai as genai

from app.core.config import settings

genai.configure(api_key=settings.GEMINI_API_KEY)


class GeminiService:

    def __init__(self):
        self.model = genai.GenerativeModel("gemini-flash-latest")

    def generate(self, prompt: str) -> str:
        response = self.model.generate_content(prompt)

        if hasattr(response, "text") and response.text:
            return response.text

        return "No response generated."

    def generate_blog(self, topic: str):

        prompt = f"""
You are an expert blog writer.

Write a professional SEO-friendly blog.

Topic:
{topic}

Requirements:
- Attractive title
- Introduction
- Headings
- Bullet points where needed
- Conclusion
- Around 700 words
"""

        response = self.model.generate_content(prompt)

        return response.text